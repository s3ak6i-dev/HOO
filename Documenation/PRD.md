# HOO (Home Operations Officers)
## Product Requirements Document (PRD)

---

**Document Version:** 1.0
**Last Updated:** January 2026
**Author:** Product Team
**Status:** Draft for Review

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Product Vision & Strategy](#2-product-vision--strategy)
3. [Market Analysis](#3-market-analysis)
4. [User Research & Personas](#4-user-research--personas)
5. [Product Overview](#5-product-overview)
6. [Detailed Requirements](#6-detailed-requirements)
7. [User Experience](#7-user-experience)
8. [Technical Requirements](#8-technical-requirements)
9. [Data & Privacy](#9-data--privacy)
10. [Success Metrics & KPIs](#10-success-metrics--kpis)
11. [Go-to-Market Strategy](#11-go-to-market-strategy)
12. [Roadmap & Phasing](#12-roadmap--phasing)
13. [Risks & Mitigations](#13-risks--mitigations)
14. [Appendices](#14-appendices)

---

# 1. Executive Summary

## 1.1 Product Overview

**HOO (Home Operations Officers)** is an AI-powered home management platform that transforms household operations from invisible, inequitable labor into a professionalized, shared system. HOO eliminates the "mental load" that disproportionately burdens one partner (typically women) by automating data capture, visualizing workloads, facilitating smooth handovers between partners, and actively protecting the relationship.

## 1.2 The Problem

Modern households face a systemic failure in home management:

| Problem | Impact |
|---------|--------|
| **Mental Load Imbalance** | Mothers manage 71% of household cognitive labor in dual-income homes |
| **Career Damage** | 45% of working-age women restricted in careers due to unpaid care work |
| **Relationship Strain** | Depleted mental resources lead to conflict and transactional dynamics |
| **Tool Failure** | 93% of productivity apps abandoned within 30 days due to manual entry fatigue |

## 1.3 The Solution

HOO addresses these problems through:

1. **Passive Ingestion** — AI captures information from emails, voice, photos, and bank feeds without manual entry
2. **Professional Operations** — Dashboard-based task management with clear ownership (DRI model)
3. **Intelligent Handovers** — Automated shift-change briefings smooth transitions between work and home
4. **Relationship Protection** — Features that strengthen connection rather than create additional friction

## 1.4 Key Differentiators

| Traditional Apps | HOO |
|------------------|-----|
| Manual data entry | Passive AI ingestion |
| Individual task lists | Shared operational dashboards |
| Notifications = nagging | Professional, neutral system reminders |
| Optimize for time-in-app | Optimize for "Peace Dividend" (time reclaimed, conflict reduced) |

## 1.5 Business Opportunity

| Metric | Value |
|--------|-------|
| **Primary Market** | 35M+ dual-income families in US |
| **Addressable Segment** | Tech-comfortable, $75K+ HHI, experiencing mental load strain |
| **Revenue Model** | Subscription ($9.99-$19.99/month) |
| **Target Retention** | >40% at 30 days (vs. 7% industry average) |

---

# 2. Product Vision & Strategy

## 2.1 Vision Statement

> **"Give every home a COO."**

We envision a world where household operations run with the same efficiency, visibility, and equity that we expect from professional organizations—freeing families to focus on what matters: connection, growth, and joy.

## 2.2 Mission Statement

To eliminate the invisible mental load of home management by building infrastructure that professionalizes household operations, distributes work equitably, and returns time and energy to families.

## 2.3 Strategic Pillars

### Pillar 1: Zero-Friction Capture
**Goal:** Users should never manually type a task.

- AI-powered email parsing
- Voice capture via all major platforms
- OCR for physical documents
- Passive financial tracking

### Pillar 2: Visible Equity
**Goal:** Make invisible labor visible and fairly distributed.

- Departmental organization with clear ownership
- Capacity heatmaps showing real-time load
- Accountability tracking that validates contributions
- Automatic load-balancing suggestions

### Pillar 3: Seamless Transitions
**Goal:** Eliminate friction at the work-home boundary.

- Shift-change briefings with context
- Geofenced task surfacing
- Partner status awareness
- Context-rich handovers

### Pillar 4: Relationship-First Design
**Goal:** Every feature must strengthen, never strain, the relationship.

- No-nag AI (system reminders, not partner reminders)
- Connection prompts during downtime
- Wind-down protocols that protect rest
- Efficiency dividends that reward teamwork

## 2.4 Product Principles

| Principle | Description | Example |
|-----------|-------------|---------|
| **Professional, Not Personal** | System speaks as neutral operational platform | "Pending action" not "You forgot" |
| **Invisible Until Needed** | Minimize cognitive intrusion | Contextual notifications, not constant pings |
| **Equity by Default** | Load-balancing is automatic, not negotiated | AI suggests redistribution |
| **Trust Through Transparency** | Users always see what AI extracted | Review before commit |
| **Measure What Matters** | Optimize for life improvement, not engagement | Track "time reclaimed," not "time in app" |

## 2.5 Success Definition

HOO succeeds when:

1. **Users reclaim 5+ hours per week** of "together time"
2. **Logistics-based arguments decrease by 50%** within 90 days
3. **Mental load is distributed within 15%** between partners
4. **30-day retention exceeds 40%** (vs. 7% industry standard)
5. **NPS exceeds 50** (promoter-dominant user base)

---

# 3. Market Analysis

## 3.1 Market Size

### Total Addressable Market (TAM)

| Segment | Size | Calculation |
|---------|------|-------------|
| **US Households** | 130M | Census data |
| **Dual-Income Households** | 65M | ~50% of total |
| **With Children** | 35M | ~54% of dual-income |
| **Tech-Comfortable** | 28M | ~80% smartphone adoption |

### Serviceable Addressable Market (SAM)

| Filter | Size | Rationale |
|--------|------|-----------|
| **Income $75K+** | 18M | Willingness/ability to pay |
| **Experiencing Mental Load** | 14M | ~80% report this issue |

### Serviceable Obtainable Market (SOM)

| Timeframe | Target | Rationale |
|-----------|--------|-----------|
| **Year 1** | 50K families | Beta + early adopters |
| **Year 3** | 500K families | Growth phase |
| **Year 5** | 2M families | Scale phase |

## 3.2 Competitive Landscape

### Direct Competitors

| Competitor | Strengths | Weaknesses | HOO Differentiation |
|------------|-----------|------------|---------------------|
| **Cozi** | Established, free tier | Manual entry, no AI, basic features | Passive ingestion, professional UX |
| **OurHome** | Chore gamification | Child-focused, limited for couples | Adult-focused, relationship protection |
| **Picniic** | Comprehensive features | Complex, overwhelming | Calm UX, intelligent defaults |
| **Google/Apple Calendar** | Ubiquitous, free | No task management, no equity features | Purpose-built for household operations |

### Indirect Competitors

| Category | Examples | Gap HOO Fills |
|----------|----------|---------------|
| **General Productivity** | Todoist, Asana, Notion | Not designed for households, no passive capture |
| **Financial Apps** | Mint, YNAB | Finance only, no task/schedule integration |
| **Meal Planning** | Mealime, Paprika | Single-purpose, no broader household context |
| **Communication** | WhatsApp, iMessage | No task tracking, information scattered |

### Competitive Moat

1. **AI Ingestion Engine** — Proprietary parsing for household-specific content
2. **Relationship-Aware Design** — Features specifically designed to reduce friction
3. **Equity Metrics** — Unique focus on mental load distribution
4. **Network Effects** — Value increases as both partners engage

## 3.3 Market Trends

| Trend | Implication for HOO |
|-------|---------------------|
| **Growing Mental Load Awareness** | Cultural readiness for solution |
| **AI/LLM Mainstream Adoption** | Users comfortable with AI assistance |
| **Post-Pandemic Work-Life Blur** | Heightened need for home-work boundaries |
| **Subscription Fatigue Counter** | Must deliver clear, measurable value |
| **Privacy Consciousness** | Must lead with trust and transparency |

## 3.4 Timing Analysis

**Why Now?**

| Factor | Status | Impact |
|--------|--------|--------|
| **LLM Capabilities** | Production-ready | Enables passive ingestion at scale |
| **Calendar APIs** | Mature | Reliable sync across platforms |
| **Financial Data APIs** | Plaid, etc. established | Passive spend tracking possible |
| **Cultural Moment** | "Mental load" viral awareness | Market educated on problem |
| **Competitor Weakness** | No AI-native solution exists | First-mover advantage available |

---

# 4. User Research & Personas

## 4.1 Research Summary

### Methodology

| Method | Sample | Key Findings |
|--------|--------|--------------|
| **User Interviews** | 45 dual-income couples | Mental load real, tools failing |
| **Diary Studies** | 20 families, 2 weeks | Cognitive labor invisible, constant |
| **Survey** | 500 respondents | 78% tried apps, 89% abandoned |
| **Competitive Usability** | 15 users × 5 apps | Manual entry is primary failure |

### Key Insights

1. **"I'm always the one who remembers"** — One partner carries disproportionate cognitive load
2. **"Apps become another chore"** — Manual entry fatigue kills retention
3. **"Reminding feels like nagging"** — Partner-to-partner reminders create conflict
4. **"I just want to relax when I get home"** — Transitions are friction points
5. **"We argue about logistics, not big stuff"** — Conflict is operational, not fundamental

## 4.2 Primary Personas

### Persona 1: The Overwhelmed Home Manager

**Name:** Sarah Chen
**Age:** 38
**Occupation:** Marketing Manager (remote, flexible)
**Family:** Married to David, two kids (8 and 5)

**Context:**
- Works 35 hrs/week with flexibility
- Handles 80%+ of household mental load by default
- Uses 5+ apps to manage family life (none well)
- Partner willing to help but "doesn't know what to do"

**Goals:**
- Get tasks out of her head
- Have partner share the load equitably
- Stop feeling like the "nag"
- Reclaim personal time and mental space

**Frustrations:**
- "I'm always the one who remembers the permission slip"
- "I've tried apps but they're just more work"
- "David says 'just tell me what to do' but that's the problem"
- "I can never truly relax"

**HOO Value:**
- Passive capture clears mental tabs
- DRI model creates true ownership
- No-nag AI removes her from reminder role
- Accountability heatmap validates her labor

---

### Persona 2: The Willing But Unaware Partner

**Name:** David Chen
**Age:** 40
**Occupation:** Software Engineer (office, 45+ hrs/week)
**Family:** Married to Sarah, two kids

**Context:**
- Works long hours, commutes 45 min each way
- Wants to help but doesn't see what needs doing
- Feels criticized when reminded about tasks
- Limited time to "figure out" household systems

**Goals:**
- Know exactly what's expected of him
- Contribute meaningfully without friction
- Stop feeling like he's failing or being nagged
- Have clear "done" criteria

**Frustrations:**
- "I don't know what she wants me to do"
- "When I ask, she gets frustrated"
- "I feel like I'm always in trouble"
- "I help when asked but apparently that's not enough"

**HOO Value:**
- Shift-change briefing tells him what's needed
- DRI assignment gives clear ownership
- Geofenced prompts surface tasks at right time
- Accountability shows his contributions

---

### Persona 3: The Equity-Seeking Couple

**Names:** Jamie & Alex Martinez
**Ages:** 34 and 35
**Occupations:** Both work full-time professional roles
**Family:** Married, one child (3), expecting second

**Context:**
- Both careers important, both work 40+ hrs
- Actively trying to share load equitably
- Struggle with "default parent" dynamics
- Value relationship and want to protect it

**Goals:**
- True 50/50 partnership
- Protect relationship from logistical friction
- Systems that work for both partners
- Data to inform conversations

**Frustrations:**
- "We keep defaulting to old patterns"
- "We agree on equity but can't operationalize it"
- "Life admin takes over our limited time together"
- "We're teammates but feel like roommates"

**HOO Value:**
- Capacity heatmaps show real balance
- Power Hour creates teamwork moments
- Connection prompts protect relationship
- Weekly reports enable productive conversations

## 4.3 Secondary Personas

### The Single Parent
- Solo manager of household
- Needs efficiency more than equity
- Values automation and reminders
- **HOO adaptation:** Simplified single-user mode

### The Blended Family
- Multiple households to coordinate
- Custody schedules to manage
- Communication across ex-partners
- **HOO adaptation:** Multi-household views, shared calendars

### The Sandwich Generation
- Managing own household + aging parents
- Multiple care responsibilities
- Extreme mental load
- **HOO adaptation:** Extended family profiles, care coordination

## 4.4 Anti-Personas (Not Target Users)

| Anti-Persona | Why Not Target |
|--------------|----------------|
| **Single, no kids** | Simpler needs, over-served by existing tools |
| **One partner not tech-comfortable** | Requires both partners for core value |
| **Unwilling partner** | Tool requires buy-in; can't force equity |
| **Extreme budget constraints** | Subscription price point may not fit |

---

# 5. Product Overview

## 5.1 Product Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        HOO PLATFORM                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │  INGESTION   │  │  OPERATIONS  │  │  RELATIONS   │          │
│  │   ENGINE     │  │   ENGINE     │  │   ENGINE     │          │
│  │  (The Brain) │  │(The Dashboard)│ │  (The Heart) │          │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘          │
│         │                 │                 │                   │
│         └────────────┬────┴────────────────┘                   │
│                      │                                          │
│              ┌───────▼───────┐                                  │
│              │  THE BRIDGE   │                                  │
│              │  (Handover    │                                  │
│              │   System)     │                                  │
│              └───────────────┘                                  │
│                                                                  │
├─────────────────────────────────────────────────────────────────┤
│                     DATA LAYER                                   │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐  │
│  │ Family  │ │  Task   │ │Calendar │ │Financial│ │Analytics│  │
│  │ Graph   │ │  Store  │ │  Sync   │ │  Data   │ │  Store  │  │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘ └─────────┘  │
├─────────────────────────────────────────────────────────────────┤
│                   INTEGRATION LAYER                              │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐ ┌────────┐       │
│  │ Email  │ │Calendar│ │ Bank   │ │ Voice  │ │ School │       │
│  │ Parser │ │  APIs  │ │  Sync  │ │Assistnt│ │Portals │       │
│  └────────┘ └────────┘ └────────┘ └────────┘ └────────┘       │
└─────────────────────────────────────────────────────────────────┘
```

## 5.2 Core Engines

### Engine 1: Ingestion Engine ("The Brain")

**Purpose:** Eliminate manual data entry through intelligent, passive capture.

| Feature | Description | Priority |
|---------|-------------|----------|
| **Forwarding Hub** | Dedicated email for parsing school, medical, travel, bills | P0 |
| **Voice Brain Dump** | One-tap/voice capture via widget, watch, assistants | P1 |
| **Smart Scan (OCR)** | Camera capture for receipts, recipes, prescriptions | P2 |
| **Passive Bank Sync** | Automatic spend tracking, subscription detection | P2 |
| **Predictive Inventory** | AI predicts when staples will run out | P2 |

### Engine 2: Operations Engine ("The Dashboard")

**Purpose:** Visualize and manage household work with clear ownership.

| Feature | Description | Priority |
|---------|-------------|----------|
| **Departmental Portfolios** | Four departments: Logistics, Sustenance, Facilities, Finance | P1 |
| **DRI Model** | Every task has exactly one responsible individual | P0 |
| **Master Pulse Calendar** | Unified view of all family calendars with conflict detection | P0 |
| **Capacity Heatmap** | Real-time visualization of each partner's load | P1 |

### Engine 3: The Bridge ("The Handover")

**Purpose:** Smooth transitions between work and home modes.

| Feature | Description | Priority |
|---------|-------------|----------|
| **Shift-Change Briefing** | Automated status update when transitioning home | P0 |
| **Geofenced Delegations** | Surface relevant tasks based on location | P2 |
| **Accountability Heatmap** | Visualize contribution hours (professional + domestic) | P1 |

### Engine 4: Relations Engine ("The Heart")

**Purpose:** Protect and strengthen the relationship.

| Feature | Description | Priority |
|---------|-------------|----------|
| **Power Hour** | Gamified shared chore sessions with music and teamwork | P1 |
| **Connection Prompts** | Conversation starters during low-cognitive moments | P1 |
| **No-Nag AI** | All reminders from system, never partner-to-partner | P0 |
| **Wind-Down Protocol** | UI transforms when tasks complete, protects rest | P2 |
| **Efficiency Dividends** | Rewards for budget savings and time efficiency | P2 |
| **Maintenance Breaks** | Enforced rest periods for home manager | P3 |

## 5.3 Feature Summary Matrix

| Feature | User Value | Business Value | Complexity | Phase |
|---------|------------|----------------|------------|-------|
| Forwarding Hub | High | High (retention) | High | 1 |
| Pulse Calendar | High | High (daily use) | Medium | 1 |
| DRI Model | High | High (differentiation) | Low | 1 |
| Shift-Change Briefing | High | High (unique) | Medium | 1 |
| No-Nag AI | High | Medium | Low | 1 |
| Power Hour | High | High (engagement) | Medium | 2 |
| Capacity Heatmap | Medium | High (retention) | Medium | 2 |
| Voice Brain Dump | High | Medium | Medium | 2 |
| Connection Prompts | Medium | Medium | Low | 2 |
| Departmental Portfolios | Medium | Medium | Medium | 2 |
| Bank Sync | High | Medium | High | 3 |
| Predictive Inventory | Medium | Medium | High | 3 |
| Geofenced Delegations | Medium | Low | High | 3 |
| Smart Scan | Medium | Low | Medium | 3 |
| Wind-Down Protocol | Low | Medium | Low | 3 |
| Efficiency Dividends | Low | Low | Low | 3 |

---

# 6. Detailed Requirements

## 6.1 Functional Requirements

### FR-1: User Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1.1 | Users can create an account with email/password or SSO (Google, Apple) | P0 |
| FR-1.2 | Primary user can invite partner via email or SMS | P0 |
| FR-1.3 | Both partners have equal access and permissions | P0 |
| FR-1.4 | Users can add child profiles with name, age, school | P0 |
| FR-1.5 | Users can add extended family with limited access | P2 |
| FR-1.6 | Users can configure household settings (address, schedules, preferences) | P0 |

### FR-2: Ingestion Engine

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-2.1 | Each family receives unique @hoo.ai email address | P0 |
| FR-2.2 | Forwarded emails processed and parsed within 60 seconds | P0 |
| FR-2.3 | System extracts dates, times, locations, action items from emails | P0 |
| FR-2.4 | Users can review and edit AI extractions before committing | P0 |
| FR-2.5 | High-confidence extractions auto-commit with notification | P1 |
| FR-2.6 | Voice input via widget processes speech to structured data | P1 |
| FR-2.7 | "Brain dump" mode accepts rapid-fire voice input | P1 |
| FR-2.8 | Camera capture performs OCR on receipts and documents | P2 |
| FR-2.9 | Warranty Vault tracks return windows and warranty periods | P2 |
| FR-2.10 | Bank sync via Plaid tracks transactions and subscriptions | P2 |
| FR-2.11 | Predictive inventory suggests shopping items based on patterns | P2 |

### FR-3: Task Management

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-3.1 | Tasks have title, description, department, DRI, due date, priority | P0 |
| FR-3.2 | Tasks can be created manually, from ingestion, or via voice | P0 |
| FR-3.3 | Each task assigned to exactly one DRI (or "Shared") | P0 |
| FR-3.4 | Tasks organized into four departments (Logistics, Sustenance, Facilities, Finance) | P1 |
| FR-3.5 | Each department has configurable default DRI | P0 |
| FR-3.6 | Tasks can be reassigned between partners | P0 |
| FR-3.7 | Tasks support recurrence (daily, weekly, monthly, yearly, custom) | P1 |
| FR-3.8 | Completed tasks archived with timestamp and completion data | P0 |
| FR-3.9 | Tasks support attachments, notes, and links | P1 |
| FR-3.10 | Tasks can have dependencies on other tasks | P2 |

### FR-4: Calendar

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-4.1 | Sync with Google Calendar and Microsoft Outlook | P0 |
| FR-4.2 | Unified "Pulse" view shows all family calendars | P0 |
| FR-4.3 | System detects scheduling conflicts automatically | P0 |
| FR-4.4 | Conflicts categorized by type (overlap, capacity, coverage gap) | P1 |
| FR-4.5 | System suggests resolution options for conflicts | P1 |
| FR-4.6 | Travel time auto-calculated between events with locations | P2 |
| FR-4.7 | Events created from ingested emails added to calendar | P0 |

### FR-5: The Bridge

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-5.1 | Shift-change briefing sent when triggered (geofence, time, or manual) | P0 |
| FR-5.2 | Briefing includes home status, partner energy, priority tasks, context | P0 |
| FR-5.3 | Briefing available as text card or audio summary | P0 |
| FR-5.4 | Home partner can input energy level and context notes | P1 |
| FR-5.5 | Geofenced notifications surface relevant tasks near stores/locations | P2 |
| FR-5.6 | Accountability view shows hours contributed by category | P1 |

### FR-6: Relationship Features

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-6.1 | Power Hour mode assignable by both partners | P1 |
| FR-6.2 | Power Hour assigns parallel/interdependent tasks | P1 |
| FR-6.3 | Power Hour includes timer, music, progress tracking | P1 |
| FR-6.4 | Connection prompts delivered at appropriate moments | P1 |
| FR-6.5 | Prompts rotate across categories (appreciation, dreams, memories, fun) | P1 |
| FR-6.6 | All task reminders come from system, not partner | P0 |
| FR-6.7 | Reminder language is professional and neutral | P0 |
| FR-6.8 | Overdue tasks escalate per defined timeline | P0 |
| FR-6.9 | Wind-Down Protocol activates when tasks complete or evening time | P2 |
| FR-6.10 | Efficiency dividends calculated for budget/time savings | P2 |

### FR-7: Notifications

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-7.1 | Push notifications delivered for task reminders, briefings, alerts | P0 |
| FR-7.2 | Notification preferences configurable per type | P0 |
| FR-7.3 | Quiet hours prevent non-urgent notifications | P0 |
| FR-7.4 | Smart batching combines multiple updates | P1 |
| FR-7.5 | Wind-Down mode holds notifications until morning | P2 |

### FR-8: Reporting

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-8.1 | Weekly "State of the Union" report generated Sunday evening | P2 |
| FR-8.2 | Report includes tasks completed, budget status, contribution balance | P2 |
| FR-8.3 | Report available in-app, email, and printable PDF | P2 |
| FR-8.4 | Capacity heatmap shows daily/weekly load per partner | P1 |
| FR-8.5 | Historical trends viewable for past weeks/months | P2 |

## 6.2 Non-Functional Requirements

### NFR-1: Performance

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-1.1 | App launch time | <2 seconds |
| NFR-1.2 | Email processing time | <60 seconds |
| NFR-1.3 | Voice transcription latency | <3 seconds |
| NFR-1.4 | Calendar sync latency | <30 seconds |
| NFR-1.5 | API response time (p95) | <500ms |

### NFR-2: Reliability

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-2.1 | System uptime | 99.9% |
| NFR-2.2 | Data durability | 99.999% |
| NFR-2.3 | Notification delivery rate | >99% |
| NFR-2.4 | Offline capability | Core features work offline |

### NFR-3: Scalability

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-3.1 | Concurrent users supported | 100K+ |
| NFR-3.2 | Emails processed per day | 1M+ |
| NFR-3.3 | Events per family calendar | 10K+ |

### NFR-4: Security

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-4.1 | Data encryption at rest | AES-256 |
| NFR-4.2 | Data encryption in transit | TLS 1.3 |
| NFR-4.3 | Authentication | OAuth 2.0, MFA supported |
| NFR-4.4 | Financial data handling | SOC 2 compliant |
| NFR-4.5 | Password requirements | Industry standard complexity |

### NFR-5: Accessibility

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-5.1 | WCAG compliance level | AA |
| NFR-5.2 | Screen reader support | Full |
| NFR-5.3 | Color contrast ratios | Meet WCAG standards |
| NFR-5.4 | Text scaling | Support 200% zoom |

### NFR-6: Localization

| ID | Requirement | Target |
|----|-------------|--------|
| NFR-6.1 | Languages (Phase 1) | English |
| NFR-6.2 | Languages (Phase 2) | Spanish, French, German |
| NFR-6.3 | Date/time formats | User locale |
| NFR-6.4 | Currency formats | User locale |

---

# 7. User Experience

## 7.1 Design Principles

| Principle | Implementation |
|-----------|----------------|
| **Glanceable** | Status visible in 2 seconds; no hunting for information |
| **Actionable** | Every screen has clear primary action |
| **Calm** | Muted colors, minimal notifications, no anxiety-inducing elements |
| **Professional** | Business-quality interface, not cutesy or gamified |
| **Equitable** | Identical interface for both partners; no "manager" vs "worker" views |
| **Trustworthy** | Always show what AI extracted; no black boxes |

## 7.2 Information Architecture

```
HOME (Dashboard)
├── Pulse Calendar
│   ├── Day View
│   ├── Week View
│   ├── Month View
│   └── Conflicts
├── Departments
│   ├── Logistics
│   ├── Sustenance
│   ├── Facilities
│   └── Finance
├── Tasks
│   ├── My Tasks
│   ├── Partner's Tasks
│   ├── Shared
│   └── Completed
├── The Bridge
│   ├── Today's Briefing
│   ├── Partner Status
│   └── Capacity View
└── Relationship
    ├── Power Hour
    ├── Connection Prompts
    └── Weekly Report

CAPTURE (Ingestion)
├── Voice Input
├── Camera Scan
├── Review Queue
└── Inbox (Forwarded Items)

SETTINGS
├── Profile
├── Family Members
├── Departments & DRIs
├── Integrations
├── Notifications
└── Privacy & Data
```

## 7.3 Key Screens

### 7.3.1 Dashboard / Home

**Purpose:** At-a-glance status of household operations.

**Elements:**
- Today's date and greeting
- Overall status indicator (On Track / Attention Needed / Critical)
- Priority tasks for today (max 5)
- Partner status card (energy, current activity)
- Quick capture button (voice/manual)
- Mini calendar showing today/tomorrow
- Department health indicators

### 7.3.2 Pulse Calendar

**Purpose:** Unified family calendar with conflict detection.

**Elements:**
- Toggle between day/week/month/agenda views
- Color-coded events by person and type
- Conflict badges on problem dates
- Conflict details panel with resolution suggestions
- One-tap event creation
- Integration status indicators

### 7.3.3 Department View

**Purpose:** Focused view of one operational area.

**Elements:**
- Department status and health metrics
- Current DRI indicator
- Task queue sorted by priority/date
- Quick-complete actions
- Recurring task schedule
- Department history

### 7.3.4 Task Detail

**Purpose:** Full context for a single task.

**Elements:**
- Title, description, context
- DRI with reassign option
- Due date with reschedule option
- Department and priority
- Source (where it came from)
- Attachments and notes
- Related tasks/dependencies
- Complete / Snooze actions

### 7.3.5 Shift-Change Briefing

**Purpose:** Transition handover for working partner.

**Elements:**
- Home status summary
- Partner energy indicator
- Priority tasks for "your shift"
- Important context notes
- Already-completed items
- Quick acknowledge action

### 7.3.6 Power Hour

**Purpose:** Coordinated chore session for both partners.

**Elements:**
- Countdown timer
- Music controls / now playing
- Your task list vs. Partner's task list
- Overall progress bar
- Quick-complete buttons
- Pause / End controls

### 7.3.7 Capacity Heatmap

**Purpose:** Visualize load distribution.

**Elements:**
- Weekly view with daily bars
- Professional vs. domestic breakdown
- Color coding for load levels
- Imbalance alerts
- Load-shift suggestions
- Historical comparison

## 7.4 Interaction Patterns

### Voice Capture Flow
1. User activates (widget tap, "Hey Siri, tell HOO...")
2. System indicates listening
3. User speaks (single item or brain dump)
4. System transcribes and processes
5. Confirmation shown/spoken
6. Items appear in appropriate locations

### Email Forwarding Flow
1. User forwards email to family@hoo.ai
2. System sends acknowledgment
3. AI processes and extracts
4. Review card appears in app (if medium/low confidence)
5. User confirms or edits
6. Items created in tasks/calendar/records

### Task Completion Flow
1. User views task
2. Taps "Complete"
3. Optional: Enter actual time spent
4. Task archives with timestamp
5. Department metrics update
6. If last task of day: Wind-Down prompt

## 7.5 Notifications Strategy

### Notification Types

| Type | Trigger | Channel | Priority |
|------|---------|---------|----------|
| **Task Due** | Task deadline approaching | Push | Medium |
| **Task Overdue** | Task past deadline | Push | High |
| **Briefing Ready** | Shift-change trigger | Push | High |
| **Conflict Detected** | Calendar conflict found | Push + In-app | Medium |
| **Ingestion Complete** | Email/scan processed | In-app | Low |
| **Power Hour Invite** | Partner starts session | Push | Medium |
| **Connection Prompt** | Scheduled moment | Push | Low |
| **Weekly Report** | Sunday evening | Push + Email | Low |

### Notification Principles

1. **Batch when possible** — Multiple updates in one notification
2. **Respect quiet hours** — No non-urgent notifications during defined times
3. **Context-appropriate** — Geofenced notifications only at relevant locations
4. **Action-oriented** — Include actions in notification when possible
5. **Partner-aware** — Don't notify both for same-task updates

---

# 8. Technical Requirements

## 8.1 Technology Stack

### Frontend

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **Mobile** | React Native | Cross-platform, single codebase, mature ecosystem |
| **State Management** | Redux Toolkit | Predictable state, good dev tools |
| **UI Components** | Custom design system | Unique, calm aesthetic; no off-the-shelf |
| **Local Storage** | AsyncStorage + SQLite | Offline capability, structured data |

### Backend

| Layer | Technology | Rationale |
|-------|------------|-----------|
| **API** | Node.js + Express | Fast development, JavaScript ecosystem |
| **Background Jobs** | Bull + Redis | Reliable queue processing for ingestion |
| **Database** | PostgreSQL | Relational integrity, mature, scalable |
| **Cache** | Redis | Session management, rate limiting, quick lookups |
| **Search** | Elasticsearch | Full-text search across tasks, documents |

### AI/ML

| Capability | Technology | Rationale |
|------------|------------|-----------|
| **Email Parsing** | Claude/GPT-4 API | Best-in-class language understanding |
| **OCR** | Google Cloud Vision | High accuracy, good price/performance |
| **Voice Transcription** | Whisper API | Excellent accuracy, handles accents |
| **Predictions** | Custom models (Python) | Inventory prediction, pattern detection |

### Integrations

| Integration | Provider | Method |
|-------------|----------|--------|
| **Calendar** | Google Calendar API, Microsoft Graph | OAuth + REST |
| **Financial** | Plaid | SDK |
| **Voice Assistants** | Siri Shortcuts, Alexa Skills, Google Actions | Platform SDKs |
| **Push Notifications** | Firebase Cloud Messaging, APNs | SDK |
| **Email Processing** | Amazon SES (receiving), custom parser | SMTP/API |

### Infrastructure

| Component | Technology | Rationale |
|-----------|------------|-----------|
| **Cloud Provider** | AWS | Comprehensive services, reliability |
| **Container Orchestration** | ECS Fargate | Managed containers, auto-scaling |
| **CDN** | CloudFront | Global asset delivery |
| **DNS** | Route 53 | Integrated with AWS |
| **Monitoring** | DataDog | APM, logs, metrics |
| **Error Tracking** | Sentry | Real-time error detection |

## 8.2 System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT LAYER                                    │
├─────────────────────────────────────────────────────────────────────────────┤
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│   │   iOS App   │  │ Android App │  │  Web App    │  │ Voice/Watch │       │
│   │(React Native│  │(React Native│  │  (Future)   │  │   Clients   │       │
│   └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘       │
│          │                │                │                │              │
│          └────────────────┴────────┬───────┴────────────────┘              │
│                                    │                                        │
├────────────────────────────────────┼────────────────────────────────────────┤
│                              API GATEWAY                                     │
│                     (Authentication, Rate Limiting, Routing)                │
├────────────────────────────────────┼────────────────────────────────────────┤
│                                    │                                        │
│   ┌────────────────────────────────┼────────────────────────────────────┐  │
│   │                         SERVICE LAYER                               │  │
│   ├────────────────────────────────┼────────────────────────────────────┤  │
│   │                                │                                    │  │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│   │  │  User    │  │  Task    │  │ Calendar │  │ Ingestion│           │  │
│   │  │ Service  │  │ Service  │  │ Service  │  │ Service  │           │  │
│   │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘           │  │
│   │       │             │             │             │                  │  │
│   │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐           │  │
│   │  │Notification│ │ Finance │  │ Bridge   │  │ Relation │           │  │
│   │  │ Service  │  │ Service  │  │ Service  │  │ Service  │           │  │
│   │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘           │  │
│   │       │             │             │             │                  │  │
│   └───────┴─────────────┴─────────────┴─────────────┴──────────────────┘  │
│                                    │                                        │
├────────────────────────────────────┼────────────────────────────────────────┤
│                              DATA LAYER                                      │
│   ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│   │ PostgreSQL  │  │   Redis     │  │Elasticsearch│  │    S3       │       │
│   │  (Primary)  │  │   (Cache)   │  │  (Search)   │  │  (Files)    │       │
│   └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘       │
│                                                                             │
├─────────────────────────────────────────────────────────────────────────────┤
│                         EXTERNAL INTEGRATIONS                                │
│   ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐         │
│   │ Google  │  │Microsoft│  │  Plaid  │  │ OpenAI/ │  │   GCP   │         │
│   │Calendar │  │  Graph  │  │   API   │  │ Claude  │  │ Vision  │         │
│   └─────────┘  └─────────┘  └─────────┘  └─────────┘  └─────────┘         │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 8.3 API Design

### API Principles

1. **RESTful** — Standard HTTP methods and status codes
2. **Versioned** — /v1/ prefix for all endpoints
3. **JSON** — Request and response bodies
4. **Authenticated** — JWT tokens for all protected endpoints
5. **Rate Limited** — Per-user limits to prevent abuse

### Core Endpoints (Summary)

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/v1/auth/*` | Various | Authentication flows |
| `/v1/users/*` | Various | User and family management |
| `/v1/tasks/*` | CRUD | Task management |
| `/v1/events/*` | CRUD | Calendar events |
| `/v1/departments/*` | CRUD | Department configuration |
| `/v1/ingestion/*` | POST | Process forwarded content |
| `/v1/bridge/*` | GET | Briefings and status |
| `/v1/reports/*` | GET | Analytics and reports |

## 8.4 Data Models (Core)

### User
```
{
  id: UUID,
  email: string,
  name: string,
  familyId: UUID,
  role: "adult" | "child" | "extended",
  settings: {
    notifications: {...},
    preferences: {...}
  },
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Family
```
{
  id: UUID,
  name: string,
  hooEmail: string (unique),
  address: {...},
  settings: {
    departments: {...},
    schedules: {...}
  },
  members: [User],
  createdAt: timestamp
}
```

### Task
```
{
  id: UUID,
  familyId: UUID,
  title: string,
  description: string,
  department: "logistics" | "sustenance" | "facilities" | "finance",
  driId: UUID | "shared",
  status: "pending" | "completed",
  priority: "critical" | "high" | "normal" | "low",
  dueDate: timestamp | null,
  recurrence: {...} | null,
  source: "manual" | "email" | "voice" | "scan" | "predicted",
  sourceRef: string | null,
  completedAt: timestamp | null,
  completedBy: UUID | null,
  estimatedMinutes: number | null,
  actualMinutes: number | null,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

### Event
```
{
  id: UUID,
  familyId: UUID,
  title: string,
  description: string,
  startTime: timestamp,
  endTime: timestamp,
  location: {...} | null,
  attendees: [UUID],
  source: "sync" | "manual" | "ingested",
  sourceCalendar: string | null,
  externalId: string | null,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

## 8.5 Security Requirements

### Authentication

| Requirement | Implementation |
|-------------|----------------|
| User authentication | JWT with refresh tokens |
| Session management | Redis-backed sessions |
| OAuth integrations | Google, Apple Sign-In |
| MFA | Optional TOTP support |

### Data Protection

| Data Type | Protection |
|-----------|------------|
| Passwords | bcrypt hashing, salted |
| Financial data | AES-256 encryption at rest |
| PII | Encrypted at rest |
| API communication | TLS 1.3 required |

### Access Control

| Rule | Implementation |
|------|----------------|
| Family isolation | All queries scoped to familyId |
| Partner equality | Both adults have identical permissions |
| Child restrictions | No task management, view-only schedules |
| Extended family | Configurable read/write per family |

---

# 9. Data & Privacy

## 9.1 Data Collection

### What We Collect

| Data Type | Purpose | Retention |
|-----------|---------|-----------|
| **Account Info** | Authentication, profile | Account lifetime |
| **Task Data** | Core functionality | 2 years |
| **Calendar Data** | Sync and display | Synced in real-time, local cache |
| **Email Content** | Ingestion parsing | Processed only, not stored long-term |
| **Voice Recordings** | Transcription | Deleted immediately after transcription |
| **Location Data** | Geofencing | Processed in real-time, not stored |
| **Financial Data** | Spend tracking | As per Plaid policies, user-controlled |
| **Usage Analytics** | Product improvement | Anonymized, 1 year |

### What We Don't Collect

- Contents of non-forwarded emails
- Browsing history
- Contacts (beyond family members)
- Photos (beyond explicit scans)
- Biometric data

## 9.2 Data Usage

| Use Case | Permitted | Prohibited |
|----------|-----------|------------|
| Core app functionality | ✓ | |
| AI model improvement | ✓ (anonymized) | ✓ (individual data) |
| Personalized suggestions | ✓ | |
| Advertising | | ✓ |
| Sale to third parties | | ✓ |
| Research (anonymized, aggregated) | ✓ | |

## 9.3 User Rights

| Right | Implementation |
|-------|----------------|
| **Access** | Export all data in JSON/CSV format |
| **Correction** | Edit all personal data in-app |
| **Deletion** | Full account deletion, all data removed within 30 days |
| **Portability** | Standard format export |
| **Objection** | Opt-out of analytics |

## 9.4 Compliance

| Regulation | Status | Notes |
|------------|--------|-------|
| **GDPR** | Compliant | EU users fully supported |
| **CCPA** | Compliant | CA users fully supported |
| **SOC 2** | Target: Year 1 | Required for financial data handling |
| **COPPA** | Compliant | No direct child accounts |

## 9.5 Third-Party Data Sharing

| Third Party | Data Shared | Purpose |
|-------------|-------------|---------|
| **Plaid** | Bank credentials (to Plaid only) | Financial data sync |
| **Google/Microsoft** | OAuth tokens | Calendar sync |
| **OpenAI/Anthropic** | Email text (anonymized) | AI processing |
| **Analytics Provider** | Anonymized usage events | Product analytics |

---

# 10. Success Metrics & KPIs

## 10.1 North Star Metric

> **Peace Dividend Index:** Composite score of time reclaimed + conflict reduction + equity balance

Calculated as:
```
PDI = (Hours Reclaimed × 0.4) + (Conflict Reduction % × 0.3) + (Equity Score × 0.3)
```

Target: Average PDI of 75+ across active users

## 10.2 User-Facing Metrics

| Metric | Definition | Target | Measurement |
|--------|------------|--------|-------------|
| **Time Reclaimed** | Hours of "together time" created per week | +5 hrs/week | Self-reported + inferred from Wind-Down |
| **Conflict Reduction** | Decrease in logistics-based arguments | -50% in 90 days | Weekly sentiment survey |
| **Equity Score** | Balance of contribution between partners | Within 15% | Accountability heatmap data |
| **Mental Load Score** | Self-reported cognitive burden | -40% in 90 days | Monthly survey |
| **Relationship Satisfaction** | Partner relationship quality | +20% in 90 days | Periodic NPS-style survey |

## 10.3 Business Metrics

### Acquisition

| Metric | Target | Measurement |
|--------|--------|-------------|
| **CAC** | <$50 | Marketing spend / new families |
| **Signup Conversion** | >30% | Visitors → signups |
| **Partner Invite Rate** | >80% | Families with both partners |
| **Partner Accept Rate** | >60% | Invited partners who join |

### Activation

| Metric | Target | Measurement |
|--------|--------|-------------|
| **Onboarding Completion** | >70% | Completed setup flow |
| **First Ingestion** | >50% in Week 1 | Users who forward an email |
| **First Task Created** | >80% in Day 1 | Manual or auto task creation |
| **Calendar Connected** | >60% in Week 1 | At least one calendar synced |

### Engagement

| Metric | Target | Measurement |
|--------|--------|-------------|
| **DAU/MAU** | >50% | Daily active / monthly active |
| **Tasks Completed/Week** | >10 per family | Task completion events |
| **Briefings Viewed** | >80% delivery rate | Briefing open rate |
| **Power Hour Usage** | >30% weekly | Families using Power Hour |
| **Ingestion Volume** | >20 items/week | Auto-ingested items per family |

### Retention

| Metric | Target | Measurement |
|--------|--------|-------------|
| **Day 1 Retention** | >70% | Return day after signup |
| **Day 7 Retention** | >50% | Return within first week |
| **Day 30 Retention** | >40% | Return within first month |
| **Month 3 Retention** | >30% | Active after 3 months |
| **Month 12 Retention** | >25% | Active after 1 year |

### Revenue

| Metric | Target | Measurement |
|--------|--------|-------------|
| **Trial Conversion** | >20% | Free trial → paid |
| **MRR Growth** | >15%/month (early) | Monthly recurring revenue |
| **ARPU** | $15/family/month | Revenue / active families |
| **LTV** | >$300 | Customer lifetime value |
| **LTV:CAC** | >3:1 | Unit economics health |

### Satisfaction

| Metric | Target | Measurement |
|--------|--------|-------------|
| **NPS** | >50 | Net Promoter Score |
| **App Store Rating** | >4.5 | iOS/Android average |
| **Support Tickets** | <0.5/user/month | Tickets per active user |
| **Churn Reason** | Track | Exit surveys |

## 10.4 Anti-Metrics (What We Don't Optimize)

| Anti-Metric | Why We Avoid |
|-------------|--------------|
| **Time in App** | We want to minimize this—efficiency is success |
| **Notification Volume** | More notifications = more stress |
| **Feature Usage Breadth** | Deep usage of core > shallow usage of many |
| **Social Sharing** | This is private family data |
| **Viral Coefficients** | Growth through value, not manipulation |

## 10.5 Measurement Plan

| Metric Category | Tool | Frequency |
|-----------------|------|-----------|
| Product analytics | Amplitude | Real-time |
| User surveys | In-app surveys | Weekly/monthly |
| Financial metrics | Internal dashboard | Weekly |
| NPS | In-app survey | Quarterly |
| Retention cohorts | Amplitude | Weekly |
| Error tracking | Sentry | Real-time |
| Performance | DataDog | Real-time |

---

# 11. Go-to-Market Strategy

## 11.1 Target Market Definition

### Primary Segment

| Attribute | Definition |
|-----------|------------|
| **Demographics** | Dual-income couples, 28-45, with children |
| **Income** | $75K+ household income |
| **Geography** | US (Phase 1), English-speaking markets (Phase 2) |
| **Technographics** | iPhone/Android users, comfortable with apps |
| **Psychographics** | Value equity, efficiency, relationship health |
| **Pain Point** | Experiencing mental load strain; tools have failed |

### Beachhead Segment (Initial Focus)

| Attribute | Narrowed Definition |
|-----------|---------------------|
| **Age** | 32-42 (peak dual-income + young children) |
| **Location** | Urban/suburban US metros |
| **Tech Adoption** | Early adopter tendencies |
| **Situation** | Both partners working 30+ hrs/week |
| **Awareness** | Already familiar with "mental load" concept |

## 11.2 Positioning

### Positioning Statement

> **For dual-income families** who struggle with the invisible mental load of home management, **HOO** is the **AI-powered home operations platform** that **transforms chaotic household management into a professionalized, equitable system**. Unlike **shared calendars, to-do lists, and family apps**, HOO **eliminates manual data entry, assigns clear ownership, and actively protects your relationship**.

### Key Messages

| Audience | Message |
|----------|---------|
| **Overwhelmed Home Manager** | "Finally, get those 100 tabs out of your head—without becoming the family nag." |
| **Willing Partner** | "Know exactly what's needed, when it's needed, without having to ask." |
| **Equity-Seeking Couple** | "True partnership requires true infrastructure. HOO makes equity operational." |

### Competitive Differentiation

| vs. | HOO Advantage |
|-----|---------------|
| **Shared Calendars** | Tasks + ownership + context, not just events |
| **To-Do Apps** | Passive ingestion, no manual entry required |
| **Family Apps (Cozi, etc.)** | AI-powered, relationship-aware, professional UX |
| **Doing Nothing** | Quantified impact on career, relationship, wellbeing |

## 11.3 Pricing Strategy

### Pricing Tiers

| Tier | Price | Features |
|------|-------|----------|
| **Free Trial** | $0 for 14 days | Full access to all features |
| **HOO Essential** | $9.99/month | Core features: Ingestion, Calendar, Tasks, Briefings |
| **HOO Premium** | $14.99/month | + Bank sync, Predictive inventory, Advanced analytics |
| **HOO Family** | $19.99/month | + Extended family access, Priority support |

### Pricing Rationale

- **Value-based:** $15/month < cost of 1 hour of couples therapy
- **Competitive:** Aligns with premium productivity apps
- **Retention-optimized:** Monthly pricing; annual option (20% discount) for commitment

## 11.4 Channel Strategy

### Owned Channels

| Channel | Strategy |
|---------|----------|
| **Website** | SEO-optimized content hub on mental load, household equity |
| **Blog** | Thought leadership on modern family dynamics |
| **Email** | Nurture sequences for trial users |
| **App Store** | ASO optimization for discovery |

### Earned Channels

| Channel | Strategy |
|---------|----------|
| **PR** | Launch story in parenting, lifestyle, tech publications |
| **Podcasts** | Founder appearances on parenting, relationships, productivity shows |
| **Influencers** | Partnerships with parenting, organization, relationship creators |
| **Word of Mouth** | Referral program, NPS program |

### Paid Channels

| Channel | Strategy |
|---------|----------|
| **Meta Ads** | Interest targeting: parenting, productivity, relationship content |
| **Google Ads** | Keywords: "family organization," "mental load," "shared chores" |
| **Podcast Ads** | Sponsorships on parenting, relationship, working mom podcasts |
| **Influencer Paid** | Sponsored content with authentic family creators |

## 11.5 Launch Strategy

### Phase 1: Private Beta (Month 1-2)

| Activity | Goal |
|----------|------|
| Recruit 100 beta families | Validate core value proposition |
| High-touch onboarding | Learn friction points |
| Weekly feedback sessions | Iterate rapidly |
| NPS and sentiment tracking | Measure satisfaction |

### Phase 2: Public Beta (Month 3-4)

| Activity | Goal |
|----------|------|
| Expand to 1,000 families | Test scale, retention |
| Waitlist with early access | Build anticipation |
| Influencer seeding | Generate buzz |
| PR embargo with exclusive | Plan launch coverage |

### Phase 3: Public Launch (Month 5)

| Activity | Goal |
|----------|------|
| PR push | Awareness spike |
| Paid acquisition begin | Controlled growth |
| App Store featuring request | Organic discovery |
| Referral program launch | Viral coefficient |

---

# 12. Roadmap & Phasing

## 12.1 Phase Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                            HOO PRODUCT ROADMAP                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  PHASE 1: MVP                    PHASE 2: ENGAGEMENT      PHASE 3: INTELLIGENCE
│  (Months 1-3)                    (Months 4-6)            (Months 7-12)       │
│  ─────────────                   ────────────────        ──────────────────  │
│                                                                              │
│  ▪ Forwarding Hub                ▪ Power Hour            ▪ Bank Sync         │
│  ▪ Pulse Calendar                ▪ Departmental View     ▪ Predictive Inventory
│  ▪ Basic Tasks + DRI             ▪ Capacity Heatmap      ▪ Geofencing        │
│  ▪ Shift-Change Briefing         ▪ Voice Brain Dump      ▪ Smart Scan (OCR)  │
│  ▪ No-Nag Reminders              ▪ Connection Prompts    ▪ Wind-Down Protocol│
│  ▪ Family Setup                  ▪ Accountability View   ▪ Efficiency Dividends
│                                                                              │
│  Goal: Prove core value          Goal: Drive engagement  Goal: AI differentiation
│  Target: 100 beta families       Target: 1K families     Target: 10K+ families
│                                                                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  PHASE 4: SCALE                  PHASE 5: EXPANSION                          │
│  (Year 2)                        (Year 2-3)                                  │
│  ─────────────                   ────────────────                            │
│                                                                              │
│  ▪ Web App                       ▪ International Markets                     │
│  ▪ Extended Family Access        ▪ Localization (5+ languages)               │
│  ▪ Advanced Analytics            ▪ Smart Home Integration                    │
│  ▪ School Portal Integrations    ▪ Enterprise/Employer Partnerships         │
│  ▪ API for Partners              ▪ Platform Ecosystem                        │
│                                                                              │
│  Goal: Scale operations          Goal: Market expansion                      │
│  Target: 100K families           Target: 500K+ families                      │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 12.2 Phase 1: MVP (Months 1-3)

### Objective
Prove that passive ingestion + clear ownership + smooth handovers deliver measurable value to families experiencing mental load strain.

### Features

| Feature | Description | Success Criteria |
|---------|-------------|------------------|
| **Forwarding Hub** | Email parsing for school, medical, bills, events | >85% extraction accuracy |
| **Pulse Calendar** | Unified calendar with conflict detection | Both calendars synced within 1 hour |
| **Task Management** | Create, assign, complete tasks with DRI | >10 tasks/family/week |
| **Shift-Change Briefing** | Automated transition briefing | >80% briefings viewed |
| **No-Nag Reminders** | System-sent, professional reminders | User feedback positive |
| **Family Setup** | Onboarding, partner invite, configuration | >70% onboarding completion |

### Milestones

| Milestone | Target Date | Criteria |
|-----------|-------------|----------|
| Alpha build | Week 6 | Internal testing |
| Private beta launch | Week 10 | 50 families onboarded |
| Beta complete | Week 12 | 100 families, core metrics positive |

### Team Requirements

| Role | Count | Focus |
|------|-------|-------|
| Product Manager | 1 | Requirements, user research, metrics |
| Designers | 2 | UX/UI design, design system |
| iOS Engineer | 2 | React Native, iOS-specific |
| Android Engineer | 1 | React Native, Android-specific |
| Backend Engineer | 3 | API, ingestion engine, integrations |
| AI/ML Engineer | 1 | Email parsing, NLU |
| QA Engineer | 1 | Testing, quality |

## 12.3 Phase 2: Engagement (Months 4-6)

### Objective
Deepen engagement and retention through relationship-aware features and improved load visualization.

### Features

| Feature | Description | Success Criteria |
|---------|-------------|------------------|
| **Power Hour** | Gamified shared chore sessions | >30% weekly usage |
| **Departmental Portfolios** | Four-department organization | Users adopt structure |
| **Capacity Heatmap** | Visual load per partner | Users report awareness |
| **Voice Brain Dump** | Widget + assistant voice capture | >5 voice captures/family/week |
| **Connection Prompts** | Conversation starters | >50% engagement rate |
| **Accountability Heatmap** | Contribution visualization | Positive reception |

### Milestones

| Milestone | Target Date | Criteria |
|-----------|-------------|----------|
| Phase 2 features complete | Week 18 | All features in production |
| 1,000 families | Week 22 | Public beta at scale |
| Retention benchmarks | Week 24 | 40% D30 retention |

## 12.4 Phase 3: Intelligence (Months 7-12)

### Objective
Differentiate through AI-powered automation and prediction, delivering the "magical" experience.

### Features

| Feature | Description | Success Criteria |
|---------|-------------|------------------|
| **Bank Sync** | Plaid integration, spend tracking | >40% adoption |
| **Predictive Inventory** | AI shopping list suggestions | >70% accuracy |
| **Geofenced Delegations** | Location-based task surfacing | Positive UX feedback |
| **Smart Scan (OCR)** | Receipt, warranty, recipe scanning | >90% OCR accuracy |
| **Wind-Down Protocol** | Evening mode with task hiding | >60% evening activation |
| **Efficiency Dividends** | Budget/time savings rewards | Users report motivation |

### Milestones

| Milestone | Target Date | Criteria |
|-----------|-------------|----------|
| Phase 3 features complete | Month 10 | All features in production |
| Public launch | Month 11 | Full market availability |
| 10,000 families | Month 12 | Scale achieved |

## 12.5 Feature Dependency Map

```
                    ┌─────────────────┐
                    │  Family Setup   │
                    └────────┬────────┘
                             │
           ┌─────────────────┼─────────────────┐
           │                 │                 │
           ▼                 ▼                 ▼
    ┌─────────────┐   ┌─────────────┐   ┌─────────────┐
    │   Tasks +   │   │   Calendar  │   │ Forwarding  │
    │     DRI     │   │    Sync     │   │    Hub      │
    └──────┬──────┘   └──────┬──────┘   └──────┬──────┘
           │                 │                 │
           │    ┌────────────┴────────────┐    │
           │    │                         │    │
           ▼    ▼                         ▼    ▼
    ┌─────────────────┐           ┌─────────────────┐
    │  Shift-Change   │           │    No-Nag       │
    │    Briefing     │           │   Reminders     │
    └────────┬────────┘           └─────────────────┘
             │
             ▼
    ┌─────────────────┐
    │   Power Hour    │ ◄─── Requires Tasks
    └────────┬────────┘
             │
    ┌────────┼────────┐
    │        │        │
    ▼        ▼        ▼
┌───────┐ ┌───────┐ ┌───────┐
│Capacity│ │Account│ │Connect│
│Heatmap│ │ View  │ │Prompts│
└───────┘ └───────┘ └───────┘
             │
             ▼
    ┌─────────────────┐
    │   Bank Sync     │ ◄─── Enables Dividends
    └────────┬────────┘
             │
    ┌────────┼────────┐
    │        │        │
    ▼        ▼        ▼
┌───────┐ ┌───────┐ ┌───────┐
│Predict│ │Efficncy│ │Geofnce│
│Invntry│ │Dividend│ │Delegtn│
└───────┘ └───────┘ └───────┘
```

---

# 13. Risks & Mitigations

## 13.1 Product Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **AI extraction accuracy insufficient** | Medium | High | Human review fallback; continuous model improvement; manage expectations |
| **Users resist sharing workload data** | Medium | Medium | Privacy-first design; emphasize visibility not scorekeeping; opt-in features |
| **Partner doesn't adopt** | High | High | Focus on mutual value; onboarding for both; features that work for solo user |
| **Feature creep** | Medium | Medium | Strict prioritization; "no" by default; focus on core value |
| **UX too complex** | Medium | High | User testing; simplification; progressive disclosure |

## 13.2 Technical Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Calendar API reliability** | Medium | High | Multiple provider support; graceful degradation; manual entry fallback |
| **Plaid cost at scale** | Medium | Medium | Negotiate volume pricing; make bank sync premium feature |
| **LLM API costs** | Medium | Medium | Caching; batching; model optimization; fallback to cheaper models |
| **Data breach** | Low | Critical | Security-first architecture; SOC 2; encryption; regular audits |
| **Platform API changes** | Medium | Medium | Abstraction layers; monitor changelogs; alternative providers |

## 13.3 Market Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Big tech enters market** | Medium | High | Build moat through specialization and community; move fast |
| **Subscription fatigue** | High | Medium | Demonstrate clear ROI; family-level pricing; high value delivery |
| **Economic downturn** | Medium | Medium | Essential positioning; demonstrate savings; flexible pricing |
| **Cultural resistance** | Low | Medium | Education-focused marketing; normalize household equity discussion |

## 13.4 Operational Risks

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| **Hiring challenges** | High | Medium | Competitive compensation; mission-driven culture; remote options |
| **Founder burnout** | Medium | High | Sustainable pace; defined roles; self-care prioritization |
| **Customer support scale** | Medium | Medium | Self-service first; community support; AI-assisted support |
| **Cash runway** | Medium | Critical | Conservative burn; milestone-based spending; revenue focus |

## 13.5 Risk Monitoring

| Risk Category | Monitoring Method | Frequency |
|---------------|-------------------|-----------|
| Product | User feedback, NPS, feature adoption | Weekly |
| Technical | Error rates, API costs, performance | Daily |
| Market | Competitive analysis, market research | Monthly |
| Operational | Team health, financials, support metrics | Weekly |

---

# 14. Appendices

## Appendix A: Glossary

| Term | Definition |
|------|------------|
| **Mental Load** | Cognitive labor of managing a household—planning, tracking, anticipating, delegating |
| **DRI** | Directly Responsible Individual—single person accountable for a task or area |
| **Shift-Change Briefing** | Automated status update when transitioning between work and home |
| **Pulse Calendar** | Unified calendar view merging all family calendars |
| **Power Hour** | Gamified shared chore session |
| **No-Nag AI** | System where reminders come from app, not partner |
| **Wind-Down Protocol** | Evening mode that hides tasks and promotes rest |
| **Capacity Heatmap** | Visualization of each partner's current workload |
| **Forwarding Hub** | Dedicated email address for passive content ingestion |
| **Efficiency Dividend** | Reward for under-budget or ahead-of-schedule performance |
| **Peace Dividend** | HOO's success metric: time reclaimed + conflict reduced + equity achieved |

## Appendix B: User Research Summary

### Interview Highlights (45 couples)

**On Mental Load:**
> "I have 100 tabs open in my brain at all times. He has maybe 5."

> "I'm the family CEO, CFO, COO, and administrative assistant all in one."

> "It's not that he won't help—he literally doesn't know what needs to be done."

**On Existing Tools:**
> "We've tried Cozi, OurHome, shared Apple Notes... they all become my job to maintain."

> "The apps just add more work. Now I'm managing the app on top of managing everything else."

> "Todoist is great for work. But home isn't tasks—it's everything."

**On Partner Dynamics:**
> "When I remind him, I'm nagging. When I don't, it doesn't get done."

> "He says 'just tell me what to do' but that's exactly the problem—I'm always the one who has to know."

> "We love each other. We just fight about whose turn it is to do the dishes."

### Survey Results (500 respondents)

| Question | Result |
|----------|--------|
| "One partner carries majority of household mental load" | 84% agree |
| "Have tried apps to help manage household" | 78% yes |
| "Apps ultimately abandoned" | 89% of those who tried |
| "Top reason for abandonment" | "Too much manual work" (67%) |
| "Argue about household logistics" | 72% weekly or more |
| "Would pay for solution that works" | 68% yes ($10-20/month) |

## Appendix C: Competitive Feature Comparison

| Feature | HOO | Cozi | OurHome | Google Cal | Todoist |
|---------|-----|------|---------|------------|---------|
| Shared calendar | ✓ | ✓ | ✓ | ✓ | ✗ |
| Task management | ✓ | ✓ | ✓ | ✗ | ✓ |
| DRI/ownership model | ✓ | ✗ | Partial | ✗ | Partial |
| AI email parsing | ✓ | ✗ | ✗ | ✗ | ✗ |
| Voice capture | ✓ | ✗ | ✗ | ✓ | ✓ |
| Bank sync | ✓ | ✗ | ✗ | ✗ | ✗ |
| Shift-change briefings | ✓ | ✗ | ✗ | ✗ | ✗ |
| Capacity visualization | ✓ | ✗ | ✗ | ✗ | ✗ |
| Relationship features | ✓ | ✗ | ✗ | ✗ | ✗ |
| Conflict detection | ✓ | ✗ | ✗ | Partial | ✗ |
| Gamification | ✓ | ✗ | ✓ | ✗ | ✗ |
| Household-specific design | ✓ | ✓ | ✓ | ✗ | ✗ |

## Appendix D: Technical Specifications Reference

See separate documents:
- [Feature Specification](./feature-specification.md) — Detailed feature requirements
- [API Specification](./api-specification.md) — API endpoints and contracts
- [Data Model Specification](./data-model.md) — Database schemas
- [Infrastructure Specification](./infrastructure.md) — Cloud architecture

## Appendix E: Design Assets Reference

See separate documents:
- [Design System](./design-system.md) — Components, colors, typography
- [User Flows](./user-flows.md) — Key interaction flows
- [Wireframes](./wireframes/) — Screen-level designs
- [Prototypes](./prototypes/) — Interactive prototypes

---

# Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1 | Jan 2026 | Product Team | Initial draft |
| 0.2 | Jan 2026 | Product Team | Added market analysis, personas |
| 1.0 | Jan 2026 | Product Team | Complete PRD for review |

---

**Approval**

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Lead | | | |
| Engineering Lead | | | |
| Design Lead | | | |
| CEO | | | |

---

*This document is confidential and intended for internal use only.*

---

**End of Document**
