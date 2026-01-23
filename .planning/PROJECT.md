# HOO - Household Operations Platform

## What This Is

HOO is an AI-powered household operations platform for dual-income Indian couples that transforms invisible, inequitable household mental load into a professionalized, shared system. Through voice-first task capture, intelligent partner sync, and relationship-protective features, HOO helps couples "run their home together" with the same clarity and accountability expected in business organizations.

## Core Value

**Make invisible household mental load visible, shareable, and manageable** — so one partner doesn't carry 71% of the cognitive labor while the other "helps when asked."

## Requirements

### Validated

(None yet — ship to validate)

### Active

**Authentication & Core**
- [ ] User can sign up with email/password
- [ ] User can log in and stay logged in across sessions
- [ ] User can reset password via email
- [ ] User can create/join a household
- [ ] User can invite partner via email/SMS/link

**Task Management**
- [ ] User can create task with title, description, due date
- [ ] User can assign task to self or partner
- [ ] User can mark task as complete
- [ ] User can edit and delete tasks
- [ ] User can view tasks by Today/Upcoming/All
- [ ] User can filter tasks by assignee, category, priority

**Voice Capture**
- [ ] User can tap mic to record voice
- [ ] Voice is transcribed (Indian English support)
- [ ] AI parses transcription into task fields
- [ ] User can confirm/edit before saving

**Partner Sync**
- [ ] Partner receives invitation notification
- [ ] Partner can accept and join household
- [ ] Both partners see shared tasks in real-time
- [ ] Tasks assigned to partner appear in their view

**Briefings**
- [ ] Morning briefing shows today's priorities
- [ ] Morning briefing shows partner's tasks
- [ ] Evening handoff shows what partner accomplished
- [ ] Briefings available as text and audio

**Load Balance**
- [ ] Dashboard shows task distribution (you vs partner)
- [ ] Weekly report summarizes contributions
- [ ] Visual balance meter (50/50 gauge)

**Notifications**
- [ ] Push notifications for task reminders
- [ ] Push notifications for partner actions
- [ ] Push notifications for briefings

### Out of Scope

- Multi-child tracking profiles — complexity, focus on couple first
- Bill pay integration — regulatory complexity, defer to v2
- Smart home integration — nice to have, not core value
- Multi-household support — edge case, not MVP
- Social features — private family data, not social app
- Gamification/points — adult-focused, not kid chores app
- Hindi/Hinglish voice — post-MVP, English first
- Email forwarding parsing — post-MVP, manual capture first
- Bank sync (Plaid) — post-MVP, focus on tasks first
- Geofenced reminders — post-MVP enhancement
- Web app — mobile-first, web later
- Apple Watch app — post-MVP

## Context

**Market Opportunity:**
- 35M+ dual-income families in India (expandable globally)
- 93% of productivity apps abandoned within 30 days due to manual entry
- No AI-native solution exists for household mental load
- Cultural moment: mental load awareness has gone viral

**Technical Environment:**
- React Native + Expo for cross-platform mobile
- Supabase for backend (auth, database, realtime)
- OpenAI Whisper for voice transcription
- OpenAI GPT-4 for task parsing
- Firebase Cloud Messaging for notifications

**Brand Identity:**
- Mascots: Ollie & Opal (friendly octopi)
- Colors: Deep Purple (#6B46C1), Warm Coral (#F56565), Soft Gold (#ECC94B)
- Tone: Warm but efficient, supportive never judgmental
- Tagline: "Run your home together"

**India-First Features (MVP focus):**
- Indian English voice recognition
- UPI-friendly (future payment integration)
- Festival awareness (future reminder integration)

**Existing Documentation:**
- `docs/PRD.md` — Full product requirements
- `docs/problem-statement.md` — Problem definition
- `docs/proposed-solution.md` — Solution architecture (4 engines)
- `docs/feature-specification.md` — Detailed feature specs
- `docs/technical-specification.md` — Tech architecture
- `docs/user-flows.md` — 15 detailed user journeys
- `docs/brand-strategy.md` — Brand positioning
- `docs/mascot-design-guide.md` — Ollie & Opal specs
- `docs/mvp-scope.md` — MVP definition
- `docs/privacy-strategy.md` — Privacy framework
- `docs/competitive-analysis.md` — Market analysis
- `IMPLEMENTATION-PLAN.md` — 150-task phased roadmap

## Constraints

- **Tech Stack**: React Native + Expo, Supabase, OpenAI APIs — already decided
- **Platform**: Mobile-first (iOS + Android via Expo), no web for MVP
- **Timeline**: 10-week MVP target
- **Voice**: Indian English first, Hindi/Hinglish post-MVP
- **Privacy**: No ads ever, subscription model, voice deleted after transcription
- **Relationship**: All reminders from system (No-Nag), never partner-to-partner blame

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| React Native + Expo | Cross-platform, fast iteration, good DX | — Pending |
| Supabase over Firebase | PostgreSQL, better RLS, realtime built-in | — Pending |
| Voice-first capture | Reduces manual entry friction (93% app abandonment) | — Pending |
| No-Nag system | Protects relationships, reminders from system only | — Pending |
| Subscription model | Privacy-first, no ad-driven data harvesting | — Pending |
| Octopi mascots | Eight arms = multitasking, friendly and memorable | — Pending |
| India-first | Large market, underserved, cultural fit | — Pending |

---
*Last updated: January 2025 after initialization*
