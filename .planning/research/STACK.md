# HOO Technology Stack Research

## Frontend Stack

### Core Framework
**React Native + Expo SDK 52** (Recommended)
- Why: Cross-platform, fast iteration, excellent DX, EAS Build for app stores
- Version: `expo@^52.0.0`, `react-native@0.76.x`

### UI Library
**NativeWind v4** (Tailwind CSS for React Native)
- Why: Consistent with web Tailwind, great DX, performant
- Version: `nativewind@^4.0.0`
- Alternative considered: Tamagui (more complex), React Native Paper (Material design not matching brand)

### State Management
**Zustand** (Recommended)
- Why: Simple, lightweight, no boilerplate, great TypeScript support
- Version: `zustand@^4.5.0`
- NOT Redux: Too much boilerplate for this app size

### Navigation
**React Navigation v7**
- Why: Standard for React Native, deep linking, TypeScript support
- Version: `@react-navigation/native@^7.0.0`

### Forms
**React Hook Form + Zod**
- Why: Performant, minimal re-renders, great validation
- Versions: `react-hook-form@^7.50.0`, `zod@^3.22.0`

### Local Storage
**MMKV** (for preferences) + **WatermelonDB** (for offline-first)
- Why: MMKV is 30x faster than AsyncStorage, WatermelonDB handles sync
- Versions: `react-native-mmkv@^2.12.0`, `@nozbe/watermelondb@^0.27.0`

---

## Backend Stack

### Primary Backend
**Supabase** (PostgreSQL, Auth, Realtime, Storage, Edge Functions)
- Why: All-in-one, excellent RLS, real-time built-in, generous free tier
- Self-hosted option available for scale

### Database
**PostgreSQL 15** via Supabase
- Schema design: households, users, tasks, events, invitations
- RLS policies for multi-tenant security

### API Layer
**Supabase Edge Functions** (Deno)
- Why: Co-located with database, automatic auth, TypeScript
- Use for: AI parsing, complex business logic, webhooks

### File Storage
**Supabase Storage**
- Why: Integrated with auth, RLS, CDN included
- Use for: Voice recordings (temp), avatars, attachments

---

## Voice/AI Stack

### Voice Recording
**expo-av**
- Why: Built into Expo, works on both platforms
- Version: `expo-av@^14.0.0`

### Speech-to-Text
**OpenAI Whisper API** (Recommended)
- Why: Best accuracy for Indian English, affordable ($0.006/min)
- Model: `whisper-1`
- Alternative: Deepgram (faster but less accurate for Indian accents)

### Task Parsing
**OpenAI GPT-4o-mini** (Recommended for MVP)
- Why: Fast, cheap ($0.15/1M input tokens), good enough for parsing
- Upgrade path: GPT-4o for complex parsing if needed
- Alternative: Claude 3 Haiku (similar price/performance)

### Prompt Template
```
Extract task from: "{transcription}"
Return JSON: { title, description, due_date, priority, category, assignee_hint }
```

---

## Realtime Stack

### Primary
**Supabase Realtime**
- Why: Built-in, WebSocket-based, works with RLS
- Use for: Task sync between partners, presence

### Presence (Optional)
**Supabase Presence**
- Why: Show partner online status, typing indicators
- Built into Supabase Realtime

---

## Notifications Stack

### Push Notifications
**Expo Notifications + Firebase Cloud Messaging**
- Why: Expo handles token management, FCM is reliable
- Version: `expo-notifications@^0.28.0`

### In-App Notifications
**Custom implementation with Zustand**
- Why: Simple, no external dependency needed

---

## Calendar Integration

### Google Calendar
**Google Calendar API v3**
- OAuth2 flow via Expo AuthSession
- Read/write events

### Outlook Calendar
**Microsoft Graph API**
- OAuth2 flow via Expo AuthSession
- Read/write events

---

## Testing Stack

### Unit Testing
**Jest + React Native Testing Library**
- Versions: `jest@^29.0.0`, `@testing-library/react-native@^12.0.0`

### E2E Testing
**Maestro** (Recommended)
- Why: Simple YAML syntax, works with Expo, visual testing
- Alternative: Detox (more complex setup)

### API Testing
**Vitest** for Edge Functions
- Why: Fast, ESM-native, works with Deno

---

## Development Tools

### Code Quality
- ESLint + Prettier
- TypeScript strict mode
- Husky + lint-staged for pre-commit

### Error Tracking
**Sentry**
- Version: `@sentry/react-native@^5.0.0`

### Analytics
**Mixpanel** or **PostHog**
- Why: Product analytics, not just page views

---

## What NOT to Use

| Don't Use | Why |
|-----------|-----|
| Redux | Overkill for this app size |
| Firebase (full) | Supabase is better for PostgreSQL + RLS |
| AsyncStorage | Use MMKV (30x faster) |
| Detox | Maestro is simpler for Expo |
| AWS Amplify | Vendor lock-in, complex |
| React Native CLI | Expo is better for this use case |

---

## Confidence Levels

| Stack Choice | Confidence | Notes |
|--------------|------------|-------|
| React Native + Expo | High | Industry standard |
| Supabase | High | Perfect fit for realtime + RLS |
| OpenAI Whisper | High | Best Indian English accuracy |
| GPT-4o-mini | Medium | May need GPT-4o for complex parsing |
| Zustand | High | Simple and effective |
| NativeWind | Medium | v4 is newer, but solid |

---

*Research completed: January 2025*
