# HOO - Household Operations Platform

## Project Overview

HOO is a **Household Operations Platform** designed specifically for dual-income Indian couples. The name stands for "Household Operations Orchestrator" and the tagline is **"Run your home together"**.

**Core Mission**: Reduce the invisible mental load of household management by making it visible, shareable, and manageable.

**Important**: HOO is NOT a dating app. It is a household coordination and task management platform for couples who already live together.

---

## Target Users

- **Primary**: Dual-income couples in Indian metros (Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune)
- **Age**: 28-45 years
- **Profile**: Both partners work full-time, often have children, struggle with coordinating household responsibilities
- **Pain Point**: One partner (traditionally women) carries disproportionate "mental load" - remembering appointments, managing groceries, coordinating with help, etc.

---

## Core Value Propositions

1. **Voice-First Capture** - Speak tasks naturally in English, Hindi, or Hinglish
2. **Partner Sync** - Real-time task sharing and delegation between partners
3. **Mental Load Visibility** - Dashboard showing who's carrying what
4. **Context Preservation** - Tasks include full context (why, when, preferences)
5. **Indian Context** - Festivals, servant management, family events built-in

---

## Brand Identity

### Mascots: Ollie & Opal

Two friendly **octopi** (NOT owls) who serve as the app's AI assistants:

- **Ollie** - The organized one, handles task management and reminders
- **Opal** - The insightful one, provides balance insights and gentle nudges

Why octopi? Eight arms = multitasking household managers juggling many responsibilities.

### Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Purple | `#6B46C1` | Primary brand color |
| Warm Coral | `#F56565` | Accents, notifications |
| Soft Gold | `#ECC94B` | Achievements, highlights |
| Lavender | `#9F7AEA` | Secondary, backgrounds |
| Cream | `#FFFAF0` | Background |

### Brand Voice

- Warm but efficient
- Supportive, never judgmental
- Uses "we" language (we're in this together)
- Culturally aware (understands Indian family dynamics)
- Light humor when appropriate

---

## Technical Architecture

### Stack

| Layer | Technology |
|-------|------------|
| Mobile | React Native + Expo |
| Web | Next.js |
| Backend | Supabase (Auth, Database, Realtime) |
| Database | PostgreSQL |
| Cache | Redis |
| Voice | OpenAI Whisper (transcription) |
| NLP | OpenAI GPT (task parsing) |
| Notifications | Firebase Cloud Messaging |

### Key Technical Decisions

1. **Voice Processing**: Audio transcribed via Whisper, then deleted immediately
2. **Privacy**: PII stripped before any external API calls
3. **Realtime**: Supabase Realtime for instant partner sync
4. **Offline**: Local-first with sync when online
5. **Language**: Indian English, Hindi, and Hinglish support

### Data Models

```
User
├── id, email, name, partner_id
├── preferences (language, notification times)
└── household_id

Household
├── id, name, created_at
├── members[]
└── settings

Task
├── id, title, description, context
├── assigned_to, created_by
├── due_date, recurring_pattern
├── status, priority
├── category (groceries, appointments, home, kids, etc.)
└── household_id

Category
├── Groceries, Appointments, Home Maintenance
├── Kids, Family, Finance, Health
└── Custom categories
```

---

## Core Features

### 1. Voice Capture
- Wake word: "Hey Ollie"
- Natural language processing for Indian English
- Supports: "Kal subah doodh lana hai" (Get milk tomorrow morning)
- Extracts: task, time, context, assignee

### 2. Operations Board
- Kanban-style task view
- Filters: Today, This Week, Assigned to Me, Assigned to Partner
- Categories with color coding
- Quick actions: Done, Snooze, Reassign

### 3. Partner Sync
- Real-time task updates
- Assignment with context
- Negotiation flow (can't do today → suggest alternative)
- No nagging - gentle nudges only

### 4. Daily Briefings
- **Morning**: Today's priorities, partner status, home status
- **Evening**: Handoff summary, what partner accomplished, suggested focus

### 5. Mental Load Dashboard
- Visual balance meter (50/50 is ideal)
- Task distribution by category
- Trends over time
- Celebration when balanced

### 6. Power Hour
- Focused task completion mode
- Timer with curated task queue
- Phone numbers ready to dial
- Completion celebration

### 7. Smart Lists
- Grocery lists that learn preferences
- Store mode with aisle optimization
- Shared with partner in real-time

---

## India-First Features

1. **Language Support**: English, Hindi, Hinglish voice and text
2. **Festival Reminders**: Diwali prep, Holi arrangements, etc.
3. **Servant/Maid Management**: Track schedules, payments, tasks
4. **Family Events**: Wedding season coordination
5. **UPI Integration**: Track household expenses
6. **Indian Calendars**: Hindu calendar events, regional holidays

---

## Privacy Principles

1. **No Ads, Ever**: Subscription-only business model
2. **Voice Deleted**: Audio files deleted immediately after transcription
3. **PII Protection**: Stripped before external API calls
4. **User Owns Data**: Export anytime, delete anytime
5. **DPDP Compliant**: Follows India's Digital Personal Data Protection Act
6. **Minimal Collection**: Only collect what's necessary
7. **Transparent**: Clear explanation of what's stored and why

---

## Key User Flows

### Onboarding
1. Download → Welcome (Meet Ollie & Opal)
2. Partner Setup (Solo or Partner Mode)
3. Quick Profile (names, household nickname)
4. Connect Services (email, calendar - optional)
5. First Capture (voice or text)
6. Home Dashboard

### Daily Usage
1. **Morning**: Receive briefing notification → Review priorities
2. **Throughout Day**: Voice capture tasks, check notifications
3. **Evening**: Handoff briefing → See partner's accomplishments
4. **Night**: Wind-down mode → All notifications paused

### Task Delegation
1. Create/view task → Tap "Assign"
2. Choose partner + deadline + context
3. Partner receives notification with full context
4. Partner can: Accept / Negotiate / Ask questions
5. Resolution logged, no awkward text threads

---

## MVP Scope

### Included in MVP
- Voice capture (English only initially)
- Basic task management (create, complete, delete)
- Partner invitation and sync
- Simple daily briefings
- Basic mental load visibility
- Push notifications

### Post-MVP
- Hindi/Hinglish voice support
- Grocery list with store mode
- Calendar integration
- Power Hour mode
- Advanced analytics
- Servant management
- Festival reminders

---

## Competitive Positioning

| Competitor | HOO Differentiator |
|------------|-------------------|
| Cozi | Partner balance focus, voice-first |
| OurHome | Not gamified for kids, adult-focused |
| WhatsApp | Structured capture, no message clutter |
| Google Calendar | Mental load visibility, context preservation |
| Todoist | Designed for couples, not individuals |

**Unique Value**: Only app focused on making invisible household labor visible and fairly distributed between partners.

---

## File Structure

```
HOO/
├── docs/
│   ├── PRD.md                    # Product Requirements
│   ├── problem-statement.md      # Problem definition
│   ├── proposed-solution.md      # Solution overview
│   ├── feature-specification.md  # Detailed features
│   ├── technical-specification.md # Tech architecture
│   ├── user-flows.md             # User journey maps
│   ├── brand-strategy.md         # Brand positioning
│   ├── mascot-design-guide.md    # Ollie & Opal specs
│   ├── mvp-scope.md              # MVP definition
│   ├── privacy-strategy.md       # Privacy framework
│   ├── competitive-analysis.md   # Market analysis
│   └── asset-design-prompts.md   # AI image prompts
├── src/                          # Source code (TBD)
└── CLAUDE.md                     # This file
```

---

## Development Guidelines

1. **Mobile-First**: Design for phones first, tablets second
2. **Offline-Capable**: Core features work without internet
3. **Performance**: App should feel instant
4. **Accessibility**: Support screen readers, large text
5. **Localization-Ready**: String externalization from day 1

---

## Key Metrics to Track

1. **Activation**: Partner invited within 48 hours
2. **Engagement**: Tasks captured per day
3. **Balance**: Mental load distribution trending toward 50/50
4. **Retention**: Weekly active household rate
5. **NPS**: Partner satisfaction score

---

*Last Updated: January 2025*
