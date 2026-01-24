# HOO MVP Scope
## Minimum Viable Product Definition

---

## Executive Summary

The HOO MVP focuses on proving the core hypothesis: **AI-assisted task capture and partner coordination can reduce mental load and improve household equity**.

We're building the smallest possible product that demonstrates value within the first week of use.

---

## 1. MVP Philosophy

### What MVP Is
- Proof of concept for core value proposition
- Enough functionality to test with real households
- Foundation for rapid iteration based on feedback

### What MVP Is NOT
- Feature-complete product
- Scalable architecture
- Polished consumer experience

### Success Criteria
| Metric | Target | Timeframe |
|--------|--------|-----------|
| Onboarding completion | >70% | First session |
| Day 7 retention | >40% | Week 1 |
| Tasks captured per user | >10 | Week 1 |
| Partner invitation rate | >50% | Week 1 |
| NPS from test users | >30 | Week 2 |

---

## 2. MVP Feature Set

### 2.1 MUST HAVE (P0) - Launch Blockers

#### User Management
| Feature | Description | Complexity |
|---------|-------------|------------|
| Email/password auth | Basic authentication | Low |
| Profile creation | Name, avatar, basic info | Low |
| Partner invitation | Invite link via SMS/email | Medium |
| Household linking | Connect two users | Medium |

#### Task Capture
| Feature | Description | Complexity |
|---------|-------------|------------|
| Manual text entry | Type to add task | Low |
| Voice capture | Speak to add task | Medium |
| Basic parsing | Extract task + due date | Medium |
| Task list view | See all tasks | Low |

#### Task Management
| Feature | Description | Complexity |
|---------|-------------|------------|
| Task status | To Do / Done | Low |
| Task assignment | Assign to self/partner | Low |
| Due dates | Set when task is due | Low |
| Basic notifications | Push for assigned tasks | Medium |

#### Dashboard
| Feature | Description | Complexity |
|---------|-------------|------------|
| Today's tasks | List of tasks due today | Low |
| Partner's tasks | See what partner has | Low |
| Quick add button | Floating action button | Low |

---

### 2.2 SHOULD HAVE (P1) - Week 2-3

#### Enhanced Capture
| Feature | Description | Complexity |
|---------|-------------|------------|
| Email forwarding | Forward emails to capture | High |
| Smart parsing | Extract context from voice | Medium |
| Recurring tasks | Weekly, monthly repeats | Medium |

#### Briefings
| Feature | Description | Complexity |
|---------|-------------|------------|
| Morning briefing | Daily summary notification | Medium |
| Evening handoff | Partner status update | Medium |

#### Task Features
| Feature | Description | Complexity |
|---------|-------------|------------|
| Task context | Add notes/details | Low |
| Categories | Home, Kids, Errands, etc. | Low |
| Priority levels | High, Medium, Low | Low |

#### Household Status
| Feature | Description | Complexity |
|---------|-------------|------------|
| Load balance visual | Who has more tasks | Medium |
| Weekly summary | Tasks completed this week | Medium |

---

### 2.3 COULD HAVE (P2) - Month 2

| Feature | Description |
|---------|-------------|
| Power Hour mode | Focused task completion |
| Grocery list | Dedicated shopping flow |
| Calendar integration | Sync with Google/Apple |
| Wind-down mode | Evening pause feature |
| Task negotiation | Request reassignment |
| Ollie/Opal personalities | Mascot interactions |

---

### 2.4 WON'T HAVE (Out of Scope)

| Feature | Reason |
|---------|--------|
| Multi-child tracking | Complexity, niche |
| Bill pay integration | Financial complexity |
| Smart home integration | Hardware dependency |
| Multiple household support | Edge case |
| Social features | Not core value |
| Gamification | Risk of trivializing |

---

## 3. Technical MVP Scope

### 3.1 Platform Decision

**MVP Platform: Mobile-first Web App (PWA)**

| Consideration | Decision | Rationale |
|--------------|----------|-----------|
| Platform | PWA | Fast to ship, works everywhere |
| Native apps | Post-MVP | After validation |
| Desktop | Responsive | No dedicated build |

### 3.2 Tech Stack (Recommended)

```
Frontend:
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- PWA capabilities

Backend:
- Supabase (Auth + Database + Realtime)
- Edge Functions for AI processing

AI/ML:
- OpenAI API (GPT-4) for parsing
- Whisper API for voice transcription

Infrastructure:
- Vercel (hosting)
- Supabase (backend)
```

### 3.3 Data Model (Core)

```typescript
// Users
User {
  id: string
  email: string
  name: string
  avatarUrl?: string
  householdId?: string
  createdAt: timestamp
}

// Households
Household {
  id: string
  name: string
  createdAt: timestamp
}

// Tasks
Task {
  id: string
  householdId: string
  title: string
  description?: string
  status: 'todo' | 'in_progress' | 'done'
  assignedTo?: string (userId)
  createdBy: string (userId)
  dueDate?: timestamp
  category?: string
  priority?: 'low' | 'medium' | 'high'
  isRecurring: boolean
  recurringPattern?: string
  createdAt: timestamp
  completedAt?: timestamp
}

// Activity Log
Activity {
  id: string
  taskId: string
  userId: string
  action: string
  timestamp: timestamp
}
```

---

## 4. MVP User Journey

### 4.1 Day 1: First Contact

```
1. User downloads/visits app
2. Creates account (email/password)
3. Sets up profile (name)
4. Invited to add partner (can skip)
5. Prompted to add first task
6. Sees dashboard with task
7. Receives first notification reminder
```

### 4.2 Day 2-3: Building Habit

```
1. Morning: Opens app, sees tasks
2. Adds 2-3 more tasks (voice or text)
3. Completes a task, marks done
4. Partner joins (if invited)
5. Partner sees shared tasks
6. First assignment to partner
7. Partner receives notification
```

### 4.3 Day 4-7: Value Realization

```
1. Both partners using daily
2. Tasks being assigned back and forth
3. Load balance visible
4. "I didn't have to remind them" moment
5. Both partners completing tasks
6. End of week: See what got done
```

---

## 5. MVP Screens (Minimal Set)

### Required Screens (10 total)

| Screen | Purpose |
|--------|---------|
| 1. Welcome/Login | Auth |
| 2. Sign Up | Create account |
| 3. Profile Setup | Name, basics |
| 4. Partner Invite | Send invitation |
| 5. Dashboard | Today's view |
| 6. Task List | All tasks |
| 7. Add Task | Create new task |
| 8. Task Detail | View/edit task |
| 9. Quick Capture | Voice input |
| 10. Settings | Basic config |

### Screen Flow

```
Welcome → Sign Up → Profile → (Partner Invite) → Dashboard
                                                     ↓
                                    ←←← Task List ←←←
                                    ↓
                                Add Task → Task Detail
                                    ↑
                              Quick Capture
```

---

## 6. MVP Timeline

### Phase 1: Foundation (Week 1-2)
- [ ] Project setup (Next.js, Supabase)
- [ ] Auth flow (sign up, login, logout)
- [ ] Basic data models
- [ ] Dashboard shell

### Phase 2: Core Tasks (Week 3-4)
- [ ] Task CRUD operations
- [ ] Task list view
- [ ] Task detail view
- [ ] Manual task entry

### Phase 3: Voice & Partner (Week 5-6)
- [ ] Voice capture integration
- [ ] AI parsing for tasks
- [ ] Partner invitation flow
- [ ] Household linking

### Phase 4: Notifications & Polish (Week 7-8)
- [ ] Push notifications
- [ ] Task assignment notifications
- [ ] Basic styling pass
- [ ] PWA configuration

### Phase 5: Testing (Week 9-10)
- [ ] Internal testing
- [ ] Bug fixes
- [ ] 5-10 household beta test
- [ ] Feedback collection

---

## 7. MVP Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Voice parsing inaccuracy | High | Fallback to manual edit, clear "did I get this right?" confirmation |
| Partner won't join | High | Solo mode still valuable, persistent invite prompts |
| Notification fatigue | Medium | Minimal notifications in MVP, let users request more |
| Task entry friction | High | Multiple capture methods, < 10 seconds to add |
| Low engagement | High | Focus on morning/evening touchpoints |

---

## 8. What We're Testing

### Hypothesis 1: Capture Friction
> "If we make task capture <10 seconds, users will capture more mental load items"

**Metrics:**
- Time to add task
- Tasks added per session
- Voice vs text ratio

### Hypothesis 2: Partner Coordination
> "If partners share visibility, they'll coordinate without nagging"

**Metrics:**
- Partner invitation rate
- Tasks assigned to partner
- Task completion by assignee

### Hypothesis 3: Mental Load Relief
> "If tasks are externalized to HOO, users will report less mental load"

**Metrics:**
- Self-reported stress (pre/post)
- "I forgot" incidents
- Partner conflict about tasks

---

## 9. MVP Budget Estimate

### Development Costs (10 weeks)
| Item | Estimate |
|------|----------|
| 1 Full-stack developer | Primary cost |
| Design assets (existing) | $0 |
| AI API costs (OpenAI) | ~$100/month |
| Supabase (Pro tier) | $25/month |
| Vercel (Pro tier) | $20/month |
| Domain + misc | $50 |

### Ongoing Costs (per 100 users)
| Item | Monthly |
|------|---------|
| OpenAI API | ~$50 |
| Supabase | $25 |
| Vercel | $20 |
| **Total** | ~$95/month |

---

## 10. Post-MVP Roadmap Preview

### MVP+1 (Month 3)
- Email forwarding capture
- Morning/evening briefings
- Basic analytics dashboard

### MVP+2 (Month 4-5)
- Native iOS app
- Calendar integration
- Power Hour mode

### MVP+3 (Month 6+)
- Native Android app
- Grocery list feature
- Advanced AI features

---

## 11. Go/No-Go Criteria

### Launch MVP if:
- [ ] Auth works reliably
- [ ] Tasks can be added (text + voice)
- [ ] Tasks can be completed
- [ ] Partner can join household
- [ ] Basic notifications work
- [ ] No critical bugs

### Hold MVP if:
- Voice capture fails >20% of time
- Auth has security issues
- Data loss bugs exist
- Partner linking breaks

---

## Appendix: MVP Feature Matrix

| Feature | P0 | P1 | P2 | Out |
|---------|:--:|:--:|:--:|:---:|
| Email auth | * | | | |
| Profile creation | * | | | |
| Partner invite | * | | | |
| Manual task entry | * | | | |
| Voice capture | * | | | |
| Task list | * | | | |
| Task completion | * | | | |
| Task assignment | * | | | |
| Due dates | * | | | |
| Push notifications | * | | | |
| Email forwarding | | * | | |
| Morning briefing | | * | | |
| Recurring tasks | | * | | |
| Categories | | * | | |
| Load balance visual | | * | | |
| Power Hour | | | * | |
| Grocery list | | | * | |
| Calendar sync | | | * | |
| Multi-household | | | | * |
| Smart home | | | | * |

---

*Document Version: 1.0*
*Last Updated: January 2026*
