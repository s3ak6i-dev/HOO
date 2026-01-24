# HOO Architecture Research

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        HOO MOBILE APP                           │
│                    (React Native + Expo)                        │
├─────────────────────────────────────────────────────────────────┤
│  UI Layer          │  State Layer       │  Service Layer        │
│  - Screens         │  - Zustand Store   │  - Supabase Client    │
│  - Components      │  - React Query     │  - Voice Service      │
│  - Navigation      │  - Local Cache     │  - AI Service         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        SUPABASE                                 │
├─────────────────────────────────────────────────────────────────┤
│  Auth        │  Database    │  Realtime   │  Storage  │  Edge   │
│  - Email/Pwd │  - PostgreSQL│  - WebSocket│  - Audio  │  - AI   │
│  - OAuth     │  - RLS       │  - Presence │  - Images │  - Parse│
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      EXTERNAL SERVICES                          │
├─────────────────────────────────────────────────────────────────┤
│  OpenAI Whisper  │  OpenAI GPT-4  │  Google Calendar  │  FCM    │
│  (Transcription) │  (Parsing)     │  (Sync)           │  (Push) │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Architecture

### Core Tables

```sql
-- Users table (extends Supabase auth.users)
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  avatar_url TEXT,
  household_id UUID REFERENCES households(id),
  partner_id UUID REFERENCES profiles(id),
  preferences JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Households table
CREATE TABLE public.households (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_by UUID NOT NULL REFERENCES profiles(id),
  settings JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tasks table
CREATE TABLE public.tasks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'in_progress', 'completed')),
  priority TEXT DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category TEXT CHECK (category IN ('logistics', 'sustenance', 'facilities', 'finance', 'other')),
  assigned_to UUID REFERENCES profiles(id),
  created_by UUID NOT NULL REFERENCES profiles(id),
  due_date DATE,
  due_time TIME,
  estimated_minutes INTEGER,
  actual_minutes INTEGER,
  context TEXT,
  recurring_pattern JSONB,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Invitations table
CREATE TABLE public.invitations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  inviter_id UUID NOT NULL REFERENCES profiles(id),
  email TEXT,
  phone TEXT,
  token TEXT UNIQUE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'expired')),
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Events table (calendar sync)
CREATE TABLE public.events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  household_id UUID NOT NULL REFERENCES households(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  title TEXT NOT NULL,
  description TEXT,
  start_time TIMESTAMPTZ NOT NULL,
  end_time TIMESTAMPTZ NOT NULL,
  location TEXT,
  source TEXT DEFAULT 'manual' CHECK (source IN ('manual', 'google', 'outlook')),
  external_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Task activity log (for analytics)
CREATE TABLE public.task_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES profiles(id),
  action TEXT NOT NULL CHECK (action IN ('created', 'assigned', 'completed', 'updated', 'deleted')),
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Row Level Security (RLS)

```sql
-- Profiles: Users can read/update their own profile
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Households: Members can read their household
CREATE POLICY "Household members can view" ON households
  FOR SELECT USING (
    id IN (SELECT household_id FROM profiles WHERE id = auth.uid())
  );

-- Tasks: Household members can CRUD tasks
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Household members can manage tasks" ON tasks
  FOR ALL USING (
    household_id IN (SELECT household_id FROM profiles WHERE id = auth.uid())
  );
```

---

## Voice Pipeline Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Record    │────▶│   Upload    │────▶│  Transcribe │────▶│    Parse    │
│   Audio     │     │  to Storage │     │  (Whisper)  │     │   (GPT-4)   │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
      │                   │                   │                   │
      ▼                   ▼                   ▼                   ▼
  expo-av            Supabase            Edge Function       Edge Function
  (client)           Storage             (transcribe)        (parse)
                                              │                   │
                                              ▼                   ▼
                                         OpenAI API          OpenAI API
                                         (Whisper)           (GPT-4o-mini)
```

### Voice Flow Steps

1. **Record**: User taps mic, expo-av records audio (m4a format)
2. **Upload**: Audio file uploaded to Supabase Storage (temp bucket)
3. **Transcribe**: Edge Function calls Whisper API, returns text
4. **Parse**: Edge Function calls GPT-4 with prompt, returns JSON
5. **Confirm**: User sees parsed task, can edit before saving
6. **Cleanup**: Audio file deleted after successful transcription

### Edge Function: Transcribe

```typescript
// supabase/functions/transcribe/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

serve(async (req) => {
  const { audioUrl } = await req.json()

  // Download audio from Storage
  const audioResponse = await fetch(audioUrl)
  const audioBlob = await audioResponse.blob()

  // Call Whisper API
  const formData = new FormData()
  formData.append('file', audioBlob, 'audio.m4a')
  formData.append('model', 'whisper-1')
  formData.append('language', 'en')

  const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}` },
    body: formData,
  })

  const { text } = await response.json()
  return new Response(JSON.stringify({ text }))
})
```

### Edge Function: Parse Task

```typescript
// supabase/functions/parse-task/index.ts
serve(async (req) => {
  const { transcription } = await req.json()

  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${Deno.env.get('OPENAI_API_KEY')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{
        role: 'system',
        content: `Extract task details from user speech. Return JSON only:
{
  "title": "concise task title",
  "description": "additional context if any",
  "due_date": "YYYY-MM-DD or null",
  "priority": "low|medium|high",
  "category": "logistics|sustenance|facilities|finance|other"
}`
      }, {
        role: 'user',
        content: transcription
      }],
      response_format: { type: 'json_object' }
    }),
  })

  const { choices } = await response.json()
  const parsed = JSON.parse(choices[0].message.content)
  return new Response(JSON.stringify(parsed))
})
```

---

## Realtime Architecture

### Supabase Realtime Subscriptions

```typescript
// Subscribe to tasks for household
const subscription = supabase
  .channel('tasks')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'tasks',
      filter: `household_id=eq.${householdId}`
    },
    (payload) => {
      if (payload.eventType === 'INSERT') addTask(payload.new)
      if (payload.eventType === 'UPDATE') updateTask(payload.new)
      if (payload.eventType === 'DELETE') removeTask(payload.old.id)
    }
  )
  .subscribe()
```

### Partner Presence

```typescript
// Track partner online status
const presenceChannel = supabase.channel('presence')

presenceChannel
  .on('presence', { event: 'sync' }, () => {
    const state = presenceChannel.presenceState()
    setPartnerOnline(Object.keys(state).length > 1)
  })
  .subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      await presenceChannel.track({
        user_id: userId,
        online_at: new Date().toISOString()
      })
    }
  })
```

---

## Offline Architecture

### Local-First with WatermelonDB

```typescript
// Database schema
const taskSchema = tableSchema({
  name: 'tasks',
  columns: [
    { name: 'server_id', type: 'string', isOptional: true },
    { name: 'title', type: 'string' },
    { name: 'status', type: 'string' },
    { name: 'household_id', type: 'string' },
    { name: 'assigned_to', type: 'string', isOptional: true },
    { name: 'due_date', type: 'number', isOptional: true },
    { name: 'synced_at', type: 'number', isOptional: true },
  ],
})

// Sync strategy
const syncWithSupabase = async () => {
  // 1. Push local changes
  const localChanges = await database.get('tasks')
    .query(Q.where('synced_at', null))
    .fetch()

  for (const task of localChanges) {
    await supabase.from('tasks').upsert(task.toJSON())
    await task.update(t => { t.synced_at = Date.now() })
  }

  // 2. Pull remote changes
  const { data } = await supabase
    .from('tasks')
    .select()
    .gt('updated_at', lastSyncTime)

  await database.write(async () => {
    for (const remote of data) {
      const local = await database.get('tasks')
        .find(remote.id)
        .catch(() => null)

      if (local) await local.update(t => Object.assign(t, remote))
      else await database.get('tasks').create(t => Object.assign(t, remote))
    }
  })
}
```

---

## Security Architecture

### Authentication Flow

```
1. User signs up → Supabase Auth creates user
2. Auth trigger → Creates profile row
3. User creates household → Becomes owner
4. User invites partner → Invitation created with token
5. Partner accepts → Linked to same household
6. Both users → RLS restricts to their household only
```

### API Security

- All API calls require valid JWT
- JWTs include user ID and household ID
- RLS policies enforce access at database level
- Edge Functions validate JWT before processing
- Rate limiting per user (100 req/min)

### Data Privacy

- Voice audio deleted after transcription
- No PII in AI prompts (generic parsing)
- Encrypted at rest (Supabase default)
- TLS for all API calls
- No third-party analytics with raw data

---

## Build Order (Dependencies)

```
Week 1-2: Foundation
├── Expo project setup
├── Supabase project setup
├── Auth implementation
├── Profile creation
└── Navigation shell

Week 3-4: Core Tasks
├── Database schema
├── Task CRUD API
├── Task list UI
└── Task detail UI

Week 5-6: Voice + AI
├── Voice recording
├── Audio upload
├── Transcription Edge Function
├── Parsing Edge Function
└── Voice capture UI

Week 7-8: Partner
├── Invitation system
├── Partner linking
├── Realtime subscriptions
└── Shared task views

Week 9-10: Polish
├── Push notifications
├── Briefings
├── Load balance
└── Testing + fixes
```

---

*Research completed: January 2025*
