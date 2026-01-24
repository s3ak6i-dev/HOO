# HOO Research Summary

## Key Findings

### Stack Recommendations

| Layer | Choice | Confidence |
|-------|--------|------------|
| **Mobile** | React Native + Expo SDK 52 | High |
| **UI** | NativeWind v4 (Tailwind) | Medium |
| **State** | Zustand | High |
| **Backend** | Supabase (Auth, DB, Realtime, Storage, Edge) | High |
| **Voice** | OpenAI Whisper | High |
| **AI Parse** | OpenAI GPT-4o-mini | High |
| **Notifications** | Expo Notifications + FCM | High |
| **Offline** | WatermelonDB | Medium |

### Table Stakes (Must Ship)

1. Task CRUD with assignment
2. Due dates and priorities
3. Push notifications
4. Partner/family sharing
5. Mobile app (iOS + Android)
6. Offline support

### Differentiators (HOO Unique)

1. **Voice-first capture** — No competitor does this well
2. **AI task parsing** — Natural language → structured task
3. **No-Nag system** — Reminders from system only
4. **Load balance visibility** — Shows who carries mental load
5. **Partner briefings** — Morning/evening handoffs
6. **India-first** — Indian English voice support

### Critical Pitfalls to Avoid

1. **Manual entry fatigue** → Voice-first solves this
2. **Solo adoption** → Partner invite in onboarding
3. **RLS policy errors** → Test thoroughly in Phase 1
4. **Voice permission issues** → Handle iOS/Android explicitly
5. **AI cost overrun** → Use GPT-4o-mini, monitor usage
6. **Partner resistance** → No-Nag system, show mutual value

### Build Order

```
Phase 1: Foundation (Auth, DB, Navigation)
    ↓
Phase 2: Core Tasks (CRUD, Lists, Assignment)
    ↓
Phase 3: Voice + AI (Recording, Whisper, GPT)
    ↓
Phase 4: Partner (Invite, Link, Realtime Sync)
    ↓
Phase 5: Dashboard (Views, Filters, Search)
    ↓
Phase 6: Notifications (Push, Reminders, Briefings)
    ↓
Phase 7: Calendar (Google, Outlook sync)
    ↓
Phase 8: Analytics (Load Balance, Weekly Reports)
    ↓
Phase 9: Polish (Power Hour, Wind-down, UX)
    ↓
Phase 10: Beta (Testing, Feedback, Launch)
```

### Risk Matrix

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| Voice accuracy | Medium | High | Test Indian English, fallback to text |
| Partner adoption | Medium | Critical | Onboarding focuses on both partners |
| AI costs | Low | Medium | GPT-4o-mini, usage monitoring |
| RLS errors | Medium | High | Comprehensive RLS testing |
| Notification delivery | Low | Medium | Multi-channel fallback |

### Success Metrics (MVP)

| Metric | Target | Why |
|--------|--------|-----|
| D7 Retention | > 50% | Early engagement signal |
| Partner Accept | > 60% | Core to value prop |
| Voice Usage | > 30% | Differentiator adoption |
| Tasks/Week | > 10 | Active usage |
| NPS | > 30 | User satisfaction |

---

## Recommendations

### Do First
1. Set up Supabase with complete RLS policies
2. Build auth flow with partner linking in mind
3. Implement voice capture early (core differentiator)
4. Test with real couples in beta

### Avoid
1. Don't add features before core loop works
2. Don't optimize before measuring
3. Don't launch without partner invitation working
4. Don't ignore Indian English testing

### Technical Decisions

| Decision | Chosen | Rationale |
|----------|--------|-----------|
| State management | Zustand | Simple, no boilerplate |
| Offline storage | WatermelonDB | Sync-friendly, performant |
| AI model | GPT-4o-mini | Cost-effective, fast |
| Real-time | Supabase Realtime | Integrated, RLS-aware |
| Notifications | Expo + FCM | Standard, reliable |

---

## Ready for Requirements

Research confirms:
- **Problem is real**: 71% mental load imbalance
- **Solution is viable**: Voice + AI + equity tracking
- **Stack is solid**: Expo + Supabase + OpenAI
- **Market exists**: Dual-income Indian couples
- **Differentiators are clear**: Voice-first, No-Nag, equity

Proceed to define REQUIREMENTS.md with confidence.

---

*Research completed: January 2025*
