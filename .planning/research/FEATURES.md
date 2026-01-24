# HOO Features Research

## Table Stakes Features

Features users EXPECT in a household/family app. Missing these = immediate churn.

| Feature | Complexity | Why Essential |
|---------|------------|---------------|
| Task creation | Low | Core functionality |
| Task completion | Low | Core functionality |
| Due dates | Low | Time-sensitive household work |
| Push notifications | Medium | Reminders are critical |
| Partner/family sharing | Medium | Household = multiple people |
| Mobile app | High | Primary use case is on-the-go |
| Offline support | Medium | Can't depend on connectivity |
| Search | Low | Find past tasks |
| Categories/tags | Low | Organization |

**Competitor Baseline (Cozi, OurHome, Picniic):**
- Shared calendar
- Shared lists (grocery, to-do)
- Basic task assignment
- Push reminders

---

## Differentiator Features

What makes HOO UNIQUE vs competitors.

### Tier 1: Core Differentiators (MVP)

| Feature | Complexity | Why Differentiating |
|---------|------------|---------------------|
| **Voice-first capture** | High | No other family app does this well |
| **Indian English voice** | High | Localized for target market |
| **AI task parsing** | Medium | Natural language → structured task |
| **No-Nag system** | Low | Reminders from system, not partner |
| **Load balance visibility** | Medium | Shows who's carrying mental load |
| **Partner handoff briefings** | Medium | Morning/evening status updates |

### Tier 2: Engagement Differentiators (Post-MVP)

| Feature | Complexity | Why Differentiating |
|---------|------------|---------------------|
| **Power Hour** | Medium | Gamified joint task session |
| **Equity metrics** | Medium | Track balance over time |
| **Wind-down mode** | Low | Relationship protection |
| **Predictive tasks** | High | AI suggests based on patterns |
| **Email forwarding** | High | Passive capture from school/medical |

---

## Anti-Features

Things to deliberately NOT build.

| Anti-Feature | Why NOT |
|--------------|---------|
| **Gamification/points** | Adult app, not kid chores. Feels patronizing. |
| **Social sharing** | Private family data, not for social. |
| **Leaderboards** | Creates competition, not collaboration. |
| **Public profiles** | Privacy-first, no social graph. |
| **Ads** | Subscription model, never ads. |
| **Data selling** | Privacy is core value. |
| **Complex permissions** | Keep it simple: household = shared. |
| **Multi-household** | Edge case, adds complexity. |
| **Kid accounts** | Focus on couple first. |

---

## Feature Complexity Matrix

### Low Complexity (1-2 days each)
- [ ] Task CRUD
- [ ] Priority levels
- [ ] Due dates
- [ ] Categories
- [ ] Task assignment
- [ ] Search
- [ ] No-Nag reminders
- [ ] Wind-down mode toggle

### Medium Complexity (3-5 days each)
- [ ] Push notifications
- [ ] Partner invitation flow
- [ ] Real-time sync
- [ ] Morning briefing
- [ ] Evening handoff
- [ ] Load balance visual
- [ ] Weekly report
- [ ] Power Hour mode
- [ ] Recurring tasks

### High Complexity (1-2 weeks each)
- [ ] Voice recording + upload
- [ ] Speech-to-text (Whisper)
- [ ] AI task parsing
- [ ] Calendar sync (Google/Outlook)
- [ ] Email forwarding + parsing
- [ ] Predictive suggestions
- [ ] Offline-first with sync
- [ ] Bank sync (Plaid)

---

## Feature Dependencies

```
Phase 1: Foundation
├── Auth (signup, login)
├── Household creation
└── Basic UI shell

Phase 2: Core Tasks (depends on Phase 1)
├── Task CRUD
├── Task list views
└── Assignment

Phase 3: Voice (depends on Phase 2)
├── Voice recording
├── Whisper transcription
└── AI parsing

Phase 4: Partner (depends on Phase 1)
├── Invitation system
├── Partner linking
└── Real-time sync (depends on Phase 2)

Phase 5: Notifications (depends on Phase 2, 4)
├── Push notification setup
├── Task reminders
└── Briefings (depends on Phase 4)

Phase 6: Calendar (depends on Phase 2)
├── Google OAuth
├── Outlook OAuth
└── Event sync

Phase 7: Analytics (depends on Phase 2, 4)
├── Load tracking
├── Balance visualization
└── Weekly reports
```

---

## Competitor Feature Analysis

### Cozi (Most Popular)
- Shared calendar ✓
- Shopping lists ✓
- To-do lists ✓
- Recipe box ✓
- Family journal ✓
- **Missing**: Voice, AI, equity metrics, load balance

### OurHome (Gamified)
- Chore assignment ✓
- Points system ✓
- Rewards ✓
- Kid-focused ✓
- **Missing**: Adult-focused, voice, AI, relationship features

### Picniic (Premium)
- Calendar ✓
- Lists ✓
- Info storage ✓
- Meal planning ✓
- **Missing**: Voice, AI, partner equity, simple UX

### Google Tasks / Keep
- Simple tasks ✓
- Sharing ✓
- Free ✓
- **Missing**: Household-specific, voice parsing, partner features

### HOO Advantage
- **Voice-first** (no one does this)
- **AI parsing** (natural language)
- **Equity focus** (mental load visibility)
- **No-Nag** (relationship protection)
- **India-first** (localization)

---

## MVP Feature Set (Recommended)

### Must Ship (P0)
1. Email/password auth
2. Household creation
3. Partner invitation (email/SMS)
4. Task CRUD
5. Task assignment
6. Due dates + priorities
7. Push notifications
8. Voice capture
9. AI task parsing
10. Basic dashboard

### Should Ship (P1)
1. Morning briefing
2. Evening handoff
3. Load balance visual
4. Recurring tasks
5. Categories
6. Search

### Could Ship (P2)
1. Power Hour
2. Calendar sync
3. Weekly report
4. Wind-down mode

---

*Research completed: January 2025*
