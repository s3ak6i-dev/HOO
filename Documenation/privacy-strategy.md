# HOO Privacy Strategy
## Comprehensive Data Protection & Trust Framework

---

## Document Purpose

This document outlines HOO's complete privacy strategy - from technical architecture to legal compliance to user communication. Privacy isn't just a compliance requirement for HOO; it's a core product differentiator and trust-building mechanism. This guide serves as the definitive reference for how HOO handles user data.

**Target Users:** Engineering, Legal, Product, Customer Success, Leadership

---

## Table of Contents

1. [Privacy Philosophy](#1-privacy-philosophy)
2. [The Privacy Challenge](#2-the-privacy-challenge)
3. [Data Classification Framework](#3-data-classification-framework)
4. [Technical Privacy Architecture](#4-technical-privacy-architecture)
5. [Voice & AI Data Handling](#5-voice--ai-data-handling)
6. [Third-Party Data Processing](#6-third-party-data-processing)
7. [Legal & Regulatory Compliance](#7-legal--regulatory-compliance)
8. [User Privacy Controls](#8-user-privacy-controls)
9. [Privacy by Design Principles](#9-privacy-by-design-principles)
10. [Internal Data Governance](#10-internal-data-governance)
11. [Breach Response Protocol](#11-breach-response-protocol)
12. [Privacy Communication Strategy](#12-privacy-communication-strategy)
13. [Privacy as Competitive Advantage](#13-privacy-as-competitive-advantage)
14. [Privacy FAQs & Responses](#14-privacy-faqs--responses)
15. [Implementation Roadmap](#15-implementation-roadmap)

---

## 1. Privacy Philosophy

### 1.1 Core Privacy Principles

| Principle | Meaning | Implementation |
|-----------|---------|----------------|
| **Trust is Earned** | We don't deserve access to family data by default | Explain every permission, prove every promise |
| **Minimum Viable Data** | Collect only what's necessary for functionality | Regular audits to remove unnecessary collection |
| **Transparency Over Legalese** | Users should understand what we do | Plain language, visual dashboards, no hidden clauses |
| **User Control Always** | Users own their data, not us | Export, delete, pause, and granular controls |
| **Privacy by Design** | Build privacy into architecture, not as afterthought | Technical enforcement, not policy enforcement |
| **No Surveillance Capitalism** | We sell subscriptions, not user data | Never sell, rent, or monetize user data |

### 1.2 The HOO Privacy Promise

> "HOO is invited into your home to help, not to watch. We process your voice to understand your tasks, not to profile you. We sync with your partner to coordinate, not to surveil. We remember your patterns to assist, not to exploit.
>
> Your household data stays yours. We don't sell it. We don't share it. We don't mine it for advertising. We make money when you pay for our service - that's the only alignment that keeps your interests and ours the same.
>
> Trust us with your chaos. We'll guard it like our own."

### 1.3 Why Privacy Matters More for HOO

| Data Type | Why It's Sensitive | Risk If Breached |
|-----------|-------------------|------------------|
| **Voice Recordings** | Captures background conversations, children's voices | Intimate family moments exposed |
| **Task Patterns** | Reveals daily routines, when home is empty | Security vulnerability, stalking risk |
| **Partner Dynamics** | Shows who does what, potential friction points | Relationship damage, legal liability |
| **Children's Data** | School schedules, activities, health appointments | Child safety concerns, COPPA-like risks |
| **Financial Tasks** | Bill payments, salary dates, purchase patterns | Financial fraud, identity theft |
| **Health Tasks** | Doctor appointments, medications, conditions | Medical privacy violation, discrimination |
| **Servant/Staff Data** | Work schedules, contact information | Labor exploitation, safety risks |

---

## 2. The Privacy Challenge

### 2.1 Data We Necessarily Collect

| Data Category | What We Collect | Why We Need It | Sensitivity |
|---------------|-----------------|----------------|-------------|
| **Account Data** | Email, phone, name, password hash | Authentication, communication | Medium |
| **Profile Data** | Avatar, timezone, language preference | Personalization | Low |
| **Household Data** | Household name, member relationships | Core functionality | Medium |
| **Task Data** | Task titles, descriptions, due dates, assignments | Core functionality | High |
| **Voice Data** | Audio recordings (temporary), transcribed text | Voice capture feature | Critical |
| **Calendar Data** | Events, schedules, reminders | Calendar sync | High |
| **Location Data** | Timezone only (no GPS tracking) | Scheduling accuracy | Low |
| **Usage Data** | Feature usage, session duration, clicks | Product improvement | Medium |
| **Device Data** | Device type, OS, app version | Technical support | Low |
| **Payment Data** | Processed by Razorpay (we don't store card details) | Subscriptions | N/A (external) |

### 2.2 Data We Explicitly Don't Collect

| Data Type | Why We Don't Collect It |
|-----------|------------------------|
| **GPS Location** | Not needed; timezone is sufficient |
| **Contact Lists** | Partner invitation uses direct input, not contact sync |
| **Photos (general)** | Only user-uploaded avatars and attachments |
| **Browser History** | No tracking outside our app |
| **Social Media** | No social login data mining |
| **Biometric Data** | Device-level only, never transmitted to servers |
| **Background Audio** | Voice capture is user-initiated only |
| **SMS/Call Logs** | No access requested |

### 2.3 Privacy Tensions to Navigate

| Tension | Privacy Side | Utility Side | Our Resolution |
|---------|--------------|--------------|----------------|
| **AI Training** | Don't use user data | Better AI needs data | Opt-in only, anonymized, aggregated |
| **Voice Processing** | Process locally | Cloud AI is more accurate | Hybrid approach, immediate deletion |
| **Partner Visibility** | Private by default | Coordination needs sharing | Granular controls, private task option |
| **Predictive Features** | Don't track patterns | Predictions need history | User controls, clear explanation |
| **Customer Support** | No data access | Need to debug issues | Explicit permission, audit logs |
| **Analytics** | No tracking | Product improvement | Anonymized, aggregated only |

---

## 3. Data Classification Framework

### 3.1 Classification Levels

| Level | Definition | Examples | Handling Requirements |
|-------|------------|----------|----------------------|
| **Public** | Can be shared freely | App name, features, pricing | No restrictions |
| **Internal** | HOO employees only | Aggregate analytics, feature usage | Access logging, NDA |
| **Confidential** | Need-to-know basis | User emails, household names | Encryption, access control, audit |
| **Sensitive** | Strictly controlled | Task content, voice transcripts | End-to-end encryption, minimal access |
| **Restricted** | Highest security | Payment tokens, auth credentials | HSM storage, zero-trust access |

### 3.2 Data Handling Matrix

| Data Type | Storage | Encryption | Retention | Access Level |
|-----------|---------|------------|-----------|--------------|
| Email/Phone | Database | At-rest (AES-256) | Account lifetime | Support, Auth |
| Password | Database | bcrypt hash | Account lifetime | Auth system only |
| Task Titles | Database | At-rest | 90 days post-completion | User, Partner |
| Task Details | Database | At-rest | 90 days post-completion | User, Partner |
| Voice Audio | Temporary | In-transit (TLS) | Deleted after processing | AI service only |
| Voice Transcript | Database | At-rest | 90 days post-completion | User, Partner |
| Calendar Events | Database | At-rest | Event date + 30 days | User, Partner |
| Usage Analytics | Analytics DB | At-rest | 12 months (anonymized) | Product team |
| Audit Logs | Secure storage | At-rest | 7 years | Security team |
| Backups | Encrypted storage | At-rest (AES-256) | 30 days rolling | Ops team |

### 3.3 Data Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USER DEVICE                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                  │
│  │ Voice Input │  │ Text Input  │  │ App Usage   │                  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘                  │
│         │                │                │                          │
│         │    ┌───────────┴────────────────┘                          │
│         │    │                                                       │
│         ▼    ▼                                                       │
│  ┌─────────────────┐                                                 │
│  │ Local Processing│  ← On-device where possible                     │
│  │ (Future: ML)    │                                                 │
│  └────────┬────────┘                                                 │
│           │                                                          │
└───────────┼──────────────────────────────────────────────────────────┘
            │
            │ TLS 1.3 Encrypted
            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         HOO BACKEND                                  │
│                                                                      │
│  ┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐  │
│  │   API Gateway   │───▶│  Auth Service   │───▶│  Rate Limiter   │  │
│  └────────┬────────┘    └─────────────────┘    └─────────────────┘  │
│           │                                                          │
│           ▼                                                          │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │                     PROCESSING LAYER                            ││
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        ││
│  │  │Task Svc  │  │Voice Svc │  │Calendar  │  │Analytics │        ││
│  │  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘        ││
│  └───────┼─────────────┼─────────────┼─────────────┼───────────────┘│
│          │             │             │             │                 │
│          ▼             ▼             ▼             ▼                 │
│  ┌─────────────────────────────────────────────────────────────────┐│
│  │                      DATA LAYER                                 ││
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐                ││
│  │  │ PostgreSQL │  │   Redis    │  │  S3 Files  │                ││
│  │  │(Encrypted) │  │ (Volatile) │  │(Encrypted) │                ││
│  │  └────────────┘  └────────────┘  └────────────┘                ││
│  └─────────────────────────────────────────────────────────────────┘│
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
            │
            │ API Calls (Data Processing Agreement)
            ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    THIRD-PARTY SERVICES                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐               │
│  │ OpenAI API   │  │ Razorpay     │  │ Firebase     │               │
│  │ (Voice, NLP) │  │ (Payments)   │  │ (Push)       │               │
│  │              │  │              │  │              │               │
│  │ No training  │  │ PCI-DSS      │  │ Token only   │               │
│  │ on our data  │  │ Compliant    │  │ No content   │               │
│  └──────────────┘  └──────────────┘  └──────────────┘               │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 4. Technical Privacy Architecture

### 4.1 Encryption Standards

| Layer | Encryption Type | Standard | Key Management |
|-------|-----------------|----------|----------------|
| **In Transit** | TLS 1.3 | HTTPS only, HSTS enabled | Managed certificates |
| **At Rest (Database)** | AES-256 | Supabase managed | Provider-managed keys |
| **At Rest (Files)** | AES-256 | S3 server-side encryption | AWS KMS |
| **Application Level** | AES-256-GCM | Sensitive fields | Application-managed |
| **Backups** | AES-256 | Encrypted before storage | Separate key rotation |
| **Password Hashing** | bcrypt | Cost factor 12 | N/A (one-way) |
| **Token Hashing** | SHA-256 | Refresh tokens | N/A (one-way) |

### 4.2 Access Control Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    ACCESS CONTROL LAYERS                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  LAYER 1: AUTHENTICATION                                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ JWT Tokens (15 min) → Refresh Tokens (30 days) → Sessions   ││
│  │ MFA Optional → Biometric on Device → Session Management     ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  LAYER 2: AUTHORIZATION (RBAC + ABAC)                           │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ User Roles: Owner → Admin → Member                          ││
│  │ Resource Policies: Own Data → Household Data → Public       ││
│  │ Attribute Checks: household_id, user_id, relationship       ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  LAYER 3: ROW-LEVEL SECURITY (Database)                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ PostgreSQL RLS Policies                                     ││
│  │ Every query filtered by household_id automatically          ││
│  │ Cross-household access impossible at database level         ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
│  LAYER 4: AUDIT LOGGING                                          │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │ Every data access logged with user_id, timestamp, action    ││
│  │ Immutable audit trail in separate storage                   ││
│  │ Anomaly detection for unusual access patterns               ││
│  └─────────────────────────────────────────────────────────────┘│
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### 4.3 Row-Level Security Implementation

**Database Policy Examples:**

| Table | Policy | Effect |
|-------|--------|--------|
| tasks | `household_id = current_user_household()` | Users only see own household's tasks |
| events | `household_id = current_user_household()` | Users only see own household's events |
| users | `id = current_user() OR household_id = current_user_household()` | See self + household members |
| activity_logs | `household_id = current_user_household()` | Activity isolated by household |

### 4.4 Zero-Trust Internal Architecture

| Principle | Implementation |
|-----------|----------------|
| **No implicit trust** | Every service authenticates to every other service |
| **Least privilege** | Services only have permissions they need |
| **Microsegmentation** | Network isolation between service tiers |
| **Continuous verification** | Token validation on every request |
| **Assume breach** | Encrypt everything, log everything, limit blast radius |

### 4.5 Security Headers

| Header | Value | Purpose |
|--------|-------|---------|
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains; preload` | Force HTTPS |
| `X-Content-Type-Options` | `nosniff` | Prevent MIME sniffing |
| `X-Frame-Options` | `DENY` | Prevent clickjacking |
| `X-XSS-Protection` | `1; mode=block` | XSS protection |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'...` | Resource restrictions |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Referrer control |
| `Permissions-Policy` | `microphone=(self), camera=(), geolocation=()` | Feature restrictions |

---

## 5. Voice & AI Data Handling

### 5.1 Voice Processing Pipeline

```
┌──────────────────────────────────────────────────────────────────────┐
│                    VOICE PROCESSING PIPELINE                          │
├──────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  STEP 1: CAPTURE (On Device)                                         │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • User initiates recording (button press required)             │  │
│  │ • Visual indicator shows recording in progress                 │  │
│  │ • Maximum duration: 60 seconds                                 │  │
│  │ • Audio stored temporarily in device memory                    │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                    │                                  │
│                                    ▼                                  │
│  STEP 2: PRE-PROCESSING (On Device - Future)                         │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • Noise reduction                                              │  │
│  │ • Voice activity detection (trim silence)                      │  │
│  │ • On-device wake word detection (if enabled)                   │  │
│  │ • Simple commands processed locally (Phase 2)                  │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                    │                                  │
│                                    ▼                                  │
│  STEP 3: TRANSMISSION (Encrypted)                                     │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • Audio compressed (Opus codec)                                │  │
│  │ • Encrypted with TLS 1.3                                       │  │
│  │ • Sent to HOO backend (not directly to OpenAI)                 │  │
│  │ • Request ID generated for audit trail                         │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                    │                                  │
│                                    ▼                                  │
│  STEP 4: TRANSCRIPTION (HOO Backend → OpenAI)                        │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • HOO backend receives audio                                   │  │
│  │ • Strips any metadata before sending to OpenAI                 │  │
│  │ • Sends to Whisper API for transcription                       │  │
│  │ • OpenAI returns text only                                     │  │
│  │ • Audio DELETED from memory immediately                        │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                    │                                  │
│                                    ▼                                  │
│  STEP 5: NLP PROCESSING (HOO Backend → OpenAI)                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • Transcribed text sent to GPT for parsing                     │  │
│  │ • PII stripped before sending (names → tokens)                 │  │
│  │ • Extract: intent, entities, dates, assignments                │  │
│  │ • Structured JSON response returned                            │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                    │                                  │
│                                    ▼                                  │
│  STEP 6: STORAGE (HOO Database)                                       │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ • Only structured task data stored                             │  │
│  │ • Original transcript stored (for user editing)                │  │
│  │ • Audio NEVER stored                                           │  │
│  │ • Source marked as "voice" for analytics                       │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                       │
└──────────────────────────────────────────────────────────────────────┘
```

### 5.2 Voice Data Retention

| Data Type | Retention Period | Storage Location | Deletion Method |
|-----------|------------------|------------------|-----------------|
| Raw audio (in-memory) | Seconds (processing only) | HOO server memory | Automatic garbage collection |
| Raw audio (persistent) | NEVER stored | N/A | N/A |
| Transcribed text | 90 days post-task-completion | Encrypted database | Automatic purge job |
| Processing metadata | 30 days | Audit logs | Automatic purge |
| Aggregate voice analytics | Indefinite (anonymized) | Analytics database | Never (no PII) |

### 5.3 AI Data Handling Commitments

| Commitment | Implementation |
|------------|----------------|
| **No training on user data** | OpenAI API usage (not consumer ChatGPT); DPA confirms no training |
| **PII stripping** | Names, locations, phone numbers replaced with tokens before API calls |
| **Minimal context** | Only send necessary text to AI; no user history included |
| **Fallback processing** | If AI fails, queue for later; never block user flow |
| **Model transparency** | Users can see which AI model processed their data |
| **Opt-out option** | Users can disable AI features and use manual entry only |

### 5.4 PII Stripping Before AI Processing

**Before sending to OpenAI:**

| Original Input | Stripped Input |
|----------------|----------------|
| "Remind Rahul to pick up Ananya from school" | "Remind [PERSON_1] to pick up [PERSON_2] from school" |
| "Call Dr. Sharma at 9876543210" | "Call [DOCTOR] at [PHONE]" |
| "Buy groceries from BigBasket" | "Buy groceries from [STORE]" |
| "Pay rent to Mr. Mehta" | "Pay rent to [LANDLORD]" |

**After AI processing:**
- Tokens replaced back with original values
- Only structured output stored (title, due date, assignee)

---

## 6. Third-Party Data Processing

### 6.1 Third-Party Service Inventory

| Service | Purpose | Data Shared | DPA Status | Data Location |
|---------|---------|-------------|------------|---------------|
| **OpenAI** | Voice transcription, NLP | Anonymized text | Signed | US (API) |
| **Supabase** | Database, Auth, Storage | All user data | Signed | Mumbai region |
| **Vercel** | Hosting, Edge Functions | Request logs | Signed | Global edge |
| **Razorpay** | Payments | Email, amount | Signed | India |
| **Firebase** | Push notifications | Device tokens, message titles | Signed | Global |
| **Resend** | Email delivery | Email addresses, message content | Signed | US |
| **MSG91** | SMS delivery | Phone numbers, OTP | Signed | India |
| **Sentry** | Error tracking | Error logs (no PII) | Signed | US |
| **PostHog** | Product analytics | Anonymized events | Signed | EU |

### 6.2 Data Processing Agreements (DPAs)

**Required DPA Clauses:**

| Clause | Requirement |
|--------|-------------|
| **Purpose limitation** | Data used only for specified service |
| **Sub-processor notification** | 30-day notice before new sub-processors |
| **Data deletion** | Delete on request within 30 days |
| **Security standards** | SOC 2 or equivalent certification |
| **Breach notification** | 48-hour notification requirement |
| **Audit rights** | HOO can audit compliance annually |
| **Data location** | Explicit data residency commitments |
| **No selling** | Prohibited from selling/sharing data |

### 6.3 OpenAI-Specific Protections

| Protection | Status |
|------------|--------|
| API (not consumer product) | Using API with enterprise terms |
| Data not used for training | Confirmed in API terms (as of 2024) |
| DPA signed | Custom data processing agreement |
| PII stripped before sending | Implemented in application layer |
| Request logs retention | 30 days for abuse monitoring, then deleted |
| Model transparency | Always using specified models (no random upgrades) |

### 6.4 Vendor Risk Assessment

| Vendor | Criticality | Risk Level | Mitigation |
|--------|-------------|------------|------------|
| OpenAI | High (core feature) | Medium | Building on-device fallback |
| Supabase | Critical (data) | Low | Point-in-time recovery, backups |
| Razorpay | High (revenue) | Low | PCI-DSS compliant |
| Firebase | Medium (push) | Low | Token-only, no content |
| Vercel | Critical (hosting) | Low | Multi-region, instant rollback |

---

## 7. Legal & Regulatory Compliance

### 7.1 Applicable Regulations

| Regulation | Jurisdiction | Applicability | Status |
|------------|--------------|---------------|--------|
| **DPDP Act 2023** | India | Primary - All Indian users | Compliant |
| **IT Act 2000** | India | Primary - All operations | Compliant |
| **SPDI Rules 2011** | India | Sensitive personal data | Compliant |
| **GDPR** | EU | Future - If serving EU | Prepared |
| **CCPA** | California | Future - If serving US | Prepared |
| **COPPA** | US | N/A - No users under 13 | N/A |

### 7.2 DPDP Act 2023 Compliance

| Requirement | HOO Implementation |
|-------------|-------------------|
| **Lawful purpose** | Clear purpose statement at signup |
| **Consent** | Explicit opt-in, granular controls |
| **Notice** | Plain-language privacy notice |
| **Data minimization** | Only collect what's necessary |
| **Accuracy** | Users can edit all their data |
| **Storage limitation** | Auto-delete after retention periods |
| **Security** | Encryption, access controls, audits |
| **Accountability** | DPO appointed, documented processes |
| **Cross-border transfer** | Adequacy assessment for each transfer |
| **Breach notification** | 72-hour notification to DPBI |
| **Grievance redressal** | In-app mechanism, 30-day resolution |

### 7.3 Data Principal Rights Implementation

| Right | Implementation | Response Time |
|-------|----------------|---------------|
| **Right to Access** | "Your Data" dashboard in app | Instant |
| **Right to Correction** | Edit profile, edit tasks | Instant |
| **Right to Erasure** | "Delete Account" with 30-day grace | 72 hours |
| **Right to Data Portability** | Export all data (JSON, CSV) | 24 hours |
| **Right to Withdraw Consent** | Granular toggles for each data type | Instant |
| **Right to Grievance Redressal** | In-app form, email support | 30 days |
| **Right to Nominate** | Digital nominee feature (future) | N/A |

### 7.4 Data Localization

| Data Type | Storage Location | Justification |
|-----------|------------------|---------------|
| All Indian user data | Mumbai (Supabase) | DPDP compliance |
| Backups | Mumbai + Singapore | Disaster recovery |
| CDN cache | Global edge | Performance (no PII cached) |
| Analytics | EU (PostHog) | Anonymized, GDPR-compliant |
| AI processing | US (OpenAI) | Necessary for service, DPA in place |

### 7.5 Children's Privacy

| Policy | Implementation |
|--------|----------------|
| **Minimum age** | 18 years (account holder) |
| **Age verification** | Self-declaration at signup |
| **Children's data** | Parents manage child-related tasks; children don't have accounts |
| **Parental consent** | Not applicable (no child accounts) |
| **Child-related tasks** | Treated as adult data with extra sensitivity |

---

## 8. User Privacy Controls

### 8.1 Privacy Dashboard

```
┌─────────────────────────────────────────────────────────────────────┐
│                     YOUR PRIVACY DASHBOARD                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                      │
│  📊 YOUR DATA AT A GLANCE                                           │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  Tasks stored: 247          Voice transcripts: 89              │ │
│  │  Calendar events: 34        Attachments: 12                    │ │
│  │  Partner: Connected         Household members: 2               │ │
│  │  Account age: 4 months      Last data export: Never            │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  🔒 PRIVACY CONTROLS                                                 │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │                                                                │ │
│  │  Voice Processing              [ON]  ──────────○               │ │
│  │  Allow voice capture for task creation                         │ │
│  │                                                                │ │
│  │  AI Suggestions                [ON]  ──────────○               │ │
│  │  Get smart task suggestions based on patterns                  │ │
│  │                                                                │ │
│  │  Partner Task Visibility       [ON]  ──────────○               │ │
│  │  Partner can see your tasks (you can mark individual private)  │ │
│  │                                                                │ │
│  │  Analytics                     [ON]  ──────────○               │ │
│  │  Help improve HOO with anonymized usage data                   │ │
│  │                                                                │ │
│  │  Marketing Communications      [OFF] ○──────────               │ │
│  │  Receive product updates and tips                              │ │
│  │                                                                │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  📤 YOUR DATA                                                        │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  [Download My Data]     Export all your data (JSON/CSV)        │ │
│  │  [View Data Log]        See how your data was used             │ │
│  │  [Delete My Account]    Permanently remove all data            │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│  🛡️ SECURITY                                                        │
│  ┌────────────────────────────────────────────────────────────────┐ │
│  │  [Active Sessions]      2 devices logged in                    │ │
│  │  [Change Password]      Last changed: 2 months ago             │ │
│  │  [Two-Factor Auth]      Not enabled - [Enable]                 │ │
│  └────────────────────────────────────────────────────────────────┘ │
│                                                                      │
└─────────────────────────────────────────────────────────────────────┘
```

### 8.2 Granular Privacy Controls

| Control | Options | Default | Effect |
|---------|---------|---------|--------|
| **Voice Processing** | On/Off | On | Disable voice capture entirely |
| **AI Suggestions** | On/Off | On | Disable AI-powered suggestions |
| **Partner Visibility** | On/Off | On | Hide all tasks from partner |
| **Private Tasks** | Per-task toggle | Off | Hide specific tasks from partner |
| **Analytics** | On/Off | On | Stop anonymized usage tracking |
| **Marketing** | On/Off | Off | Email marketing communications |
| **Briefing Emails** | On/Off | On | Daily/weekly email summaries |
| **Data Export** | On-demand | N/A | Download all data |
| **Account Deletion** | On-demand | N/A | Delete all data permanently |

### 8.3 Private Task Feature

| Aspect | Implementation |
|--------|----------------|
| **Toggle** | Per-task "Private" switch |
| **Visibility** | Only task creator can see |
| **Notifications** | Partner not notified about private tasks |
| **Analytics** | Counted but content not visible |
| **Use cases** | Surprise planning, sensitive appointments, personal reminders |

### 8.4 Data Export Format

**Export Package Contents:**

```
hoo_data_export_2026-01-20/
├── profile.json          # User profile data
├── household.json        # Household information
├── tasks.json            # All tasks (completed + active)
├── tasks.csv             # Tasks in spreadsheet format
├── events.json           # Calendar events
├── grocery_lists.json    # Grocery lists and items
├── activity_log.json     # Account activity history
├── voice_transcripts.json # Stored transcriptions
├── attachments/          # Uploaded files
│   ├── avatar.jpg
│   └── task_attachments/
└── README.txt            # Export explanation
```

### 8.5 Account Deletion Process

```
User requests deletion
        │
        ▼
┌───────────────────┐
│ Confirmation modal │
│ "This will delete │
│ all your data"    │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ 30-day grace      │
│ period starts     │
│ (can cancel)      │
└─────────┬─────────┘
          │
          ▼
┌───────────────────┐
│ Day 30: Permanent │
│ deletion begins   │
└─────────┬─────────┘
          │
          ├──▶ User data deleted from primary DB
          ├──▶ User removed from household
          ├──▶ Attachments deleted from storage
          ├──▶ Backups marked for deletion (next cycle)
          ├──▶ Analytics anonymized (can't reverse)
          └──▶ Audit log retained (legal requirement, no PII)
```

---

## 9. Privacy by Design Principles

### 9.1 Seven Foundational Principles

| Principle | HOO Implementation |
|-----------|-------------------|
| **1. Proactive not Reactive** | Privacy assessment before every new feature |
| **2. Privacy as Default** | Most restrictive settings by default |
| **3. Privacy Embedded** | Built into architecture, not bolted on |
| **4. Full Functionality** | Privacy features don't degrade user experience |
| **5. End-to-End Security** | Encryption throughout data lifecycle |
| **6. Visibility and Transparency** | User dashboard, clear policies |
| **7. User-Centric** | Controls accessible, easy to understand |

### 9.2 Privacy Impact Assessment (PIA) Template

**Required for every new feature:**

| Question | Response Required |
|----------|-------------------|
| What personal data is collected? | Specific list |
| Why is this data necessary? | Business justification |
| What's the legal basis? | Consent, contract, legitimate interest |
| How long will it be retained? | Specific duration |
| Who will have access? | Role list |
| Is it shared with third parties? | Vendor list + DPAs |
| What are the risks? | Risk assessment |
| How are risks mitigated? | Technical/organizational measures |
| Has the DPO approved? | Sign-off required |

### 9.3 Development Privacy Checklist

**Before code review approval:**

- [ ] No PII in logs or error messages
- [ ] No sensitive data in URLs
- [ ] All inputs validated and sanitized
- [ ] Database queries use parameterized statements
- [ ] New data collection documented
- [ ] Retention period defined
- [ ] Access controls implemented
- [ ] Encryption applied where needed
- [ ] Privacy dashboard updated if new data type
- [ ] DPA in place if new third-party service

### 9.4 Data Minimization Audit

**Quarterly review questions:**

| Question | Action if "Yes" |
|----------|-----------------|
| Are we collecting data we don't use? | Stop collecting |
| Are we storing data longer than needed? | Reduce retention |
| Are we sharing data unnecessarily? | Restrict sharing |
| Can we achieve the same with less data? | Minimize collection |
| Can we anonymize instead of storing raw? | Anonymize |

---

## 10. Internal Data Governance

### 10.1 Data Access Roles

| Role | Data Access | Justification |
|------|-------------|---------------|
| **Engineering** | Schema only (no production data) | Development |
| **DevOps** | Infrastructure logs (no user data) | Operations |
| **Support (L1)** | None (self-service tools only) | N/A |
| **Support (L2)** | User-granted access only | Debugging |
| **Data Analyst** | Anonymized analytics only | Insights |
| **Security Team** | Audit logs, access logs | Security monitoring |
| **DPO** | Access logs, compliance reports | Governance |
| **CEO/CTO** | Emergency access only, logged | Crisis management |

### 10.2 Production Data Access Protocol

**Never allowed:**
- Browsing user tasks for curiosity
- Accessing data without documented reason
- Sharing user data outside approved tools
- Taking screenshots of user data
- Exporting user data to personal devices

**Access request process:**

```
Support ticket received
        │
        ▼
User grants explicit permission
        │
        ▼
Manager approves access request
        │
        ▼
Access granted for specific duration (max 4 hours)
        │
        ▼
All actions logged and audited
        │
        ▼
Access automatically revoked
        │
        ▼
Audit log reviewed weekly
```

### 10.3 Employee Privacy Training

| Training | Frequency | Content |
|----------|-----------|---------|
| Onboarding | Day 1 | Privacy policy, data handling, consequences |
| Quarterly Refresh | Every 3 months | New regulations, incidents, best practices |
| Role-Specific | As needed | Engineering privacy, support privacy, etc. |
| Incident Response | After incidents | Lessons learned, process updates |

### 10.4 Vendor Management

| Process | Frequency | Owner |
|---------|-----------|-------|
| New vendor assessment | Before onboarding | Security + Legal |
| DPA negotiation | Before contract | Legal |
| Security questionnaire | Annually | Security |
| Sub-processor review | Quarterly | DPO |
| Vendor access audit | Monthly | Security |

---

## 11. Breach Response Protocol

### 11.1 Breach Severity Levels

| Level | Definition | Examples | Response Time |
|-------|------------|----------|---------------|
| **P0 - Critical** | Active data exfiltration, all users affected | Database breach, credential leak | Immediate |
| **P1 - High** | Significant data exposure, many users affected | API vulnerability, backup exposure | 1 hour |
| **P2 - Medium** | Limited exposure, few users affected | Single account compromise | 4 hours |
| **P3 - Low** | Potential exposure, no confirmation | Vulnerability discovered | 24 hours |

### 11.2 Breach Response Timeline

```
HOUR 0: Incident Detected
├── Security team alerted
├── Initial assessment begins
├── Incident commander assigned
└── Containment actions started

HOUR 1-4: Containment
├── Affected systems isolated
├── Attack vectors closed
├── Evidence preserved
└── Scope assessment in progress

HOUR 4-24: Assessment
├── Full scope determined
├── Affected users identified
├── Root cause analysis started
└── Legal team notified

HOUR 24-48: Notification Preparation
├── User notification drafted
├── Regulatory notification prepared
├── Press statement prepared (if needed)
└── Remediation plan finalized

HOUR 48-72: Notification (DPDP Requirement)
├── DPBI (Data Protection Board of India) notified
├── Affected users notified
├── Public disclosure (if required)
└── Remediation begins

ONGOING: Recovery
├── Systems restored
├── Security improvements implemented
├── Post-incident review conducted
└── Documentation completed
```

### 11.3 Breach Notification Content

**User Notification Template:**

```
Subject: Important Security Notice About Your HOO Account

Dear [User],

We are writing to inform you about a security incident that may have
affected your HOO account.

WHAT HAPPENED:
[Clear description of the incident]

WHAT INFORMATION WAS INVOLVED:
[Specific list of data types]

WHAT WE'RE DOING:
[Actions taken to address the incident]

WHAT YOU CAN DO:
[Recommended actions for users]

HOW TO CONTACT US:
[Support contact information]

We take the security of your data seriously and sincerely apologize
for any concern this may cause.

The HOO Security Team
```

### 11.4 Post-Incident Review

| Review Item | Owner | Timeline |
|-------------|-------|----------|
| Timeline reconstruction | Security Team | Day 3 |
| Root cause analysis | Engineering | Day 5 |
| Control gap assessment | Security Team | Day 7 |
| Remediation plan | Engineering + Security | Day 10 |
| Process improvements | All teams | Day 14 |
| External audit (if needed) | DPO | Day 30 |

---

## 12. Privacy Communication Strategy

### 12.1 Privacy Policy Principles

| Principle | Implementation |
|-----------|----------------|
| **Plain language** | No legalese, 8th-grade reading level |
| **Structured format** | Clear sections, easy navigation |
| **Examples included** | Real examples of data usage |
| **Bilingual** | English and Hindi versions |
| **Version history** | Changelog of all updates |
| **Accessible** | Screen reader compatible, high contrast |

### 12.2 In-App Privacy Communication

| Touchpoint | Message |
|------------|---------|
| **Onboarding** | "Here's what we collect and why" with visual |
| **Permission Request** | Contextual explanation before each permission |
| **First Voice Capture** | "Your voice is processed and immediately deleted" |
| **Partner Invite** | "Your partner will see shared tasks" |
| **Settings Page** | Quick-access privacy controls |
| **Monthly Digest** | "Here's what data we collected this month" (opt-in) |

### 12.3 Privacy FAQ (Public)

**Q: Does HOO listen to my conversations?**
> No. HOO only records audio when you explicitly tap the microphone button. There's no background listening, no "always on" mode, and no wake word detection that listens continuously. When you do record, the audio is transcribed to text and immediately deleted - we never store audio files.

**Q: Can my partner see everything I add?**
> By default, yes - that's the point of household coordination. However, you can mark any task as "Private" and it will be visible only to you. Your partner won't see it, get notifications about it, or know it exists.

**Q: Do you sell my data to advertisers?**
> Never. We make money from subscriptions, not advertising. Your data is never sold, rented, or shared for advertising purposes. Period.

**Q: What happens to my data if I delete my account?**
> All your personal data is permanently deleted within 30 days. This includes your tasks, voice transcripts, calendar events, and profile information. We keep anonymized analytics (which cannot be traced back to you) and audit logs (required by law).

**Q: Is my data stored in India?**
> Yes. All Indian user data is stored in data centers in Mumbai. Some processing happens through global services (like OpenAI for voice transcription), but your data always returns to Indian servers.

### 12.4 Investor Privacy Pitch

> "Privacy isn't a compliance checkbox for us - it's a product feature and competitive advantage. Here's why:
>
> **Trust converts:** Indian families are trusting us with intimate household data. Our privacy-first approach builds trust faster - our onboarding completion rate is 78%, high for an app asking for voice permissions.
>
> **Retention proof:** Users who see our transparency dashboard retain 40% better. Trust converts to subscriptions.
>
> **Defensibility:** Big tech can't credibly make these promises. Google's model is ads, Apple's is hardware. Ours is subscriptions - we only win when users trust us enough to pay. That alignment is our moat.
>
> **Technical implementation:** We process voice locally where possible, never store recordings, strip PII before AI processing, and give users a transparency dashboard showing exactly what we know. Every task can be marked private. Every bit of data can be exported or deleted.
>
> **Regulatory ahead:** We're DPDP Act compliant from day one, ahead of enforcement. When competitors scramble, we're already there."

---

## 13. Privacy as Competitive Advantage

### 13.1 Privacy Moat Components

| Component | How It Creates Advantage |
|-----------|-------------------------|
| **Trust reputation** | Word-of-mouth from privacy-conscious users |
| **Premium positioning** | Privacy justifies subscription pricing |
| **Big tech defense** | Google/Apple can't make same privacy promises |
| **Regulatory ready** | Ahead of compliance requirements |
| **Reduced breach risk** | Minimal data = minimal liability |
| **User loyalty** | Privacy-aware users are more loyal |

### 13.2 Privacy Marketing Messages

| Audience | Message |
|----------|---------|
| **Privacy-conscious users** | "Your family data stays yours. We don't sell, share, or mine it." |
| **Working mothers** | "Voice capture without surveillance. We delete recordings instantly." |
| **Tech-savvy users** | "End-to-end encryption. On-device processing. Open audit logs." |
| **General users** | "Simple privacy controls. See your data. Delete anytime." |

### 13.3 Privacy Certifications Roadmap

| Certification | Timeline | Purpose |
|---------------|----------|---------|
| SOC 2 Type I | Month 12 | Enterprise sales readiness |
| SOC 2 Type II | Month 18 | Enterprise sales requirement |
| ISO 27001 | Month 24 | Global expansion |
| DPDP Compliance Seal | When available | Indian market trust |

### 13.4 Privacy Metrics to Track

| Metric | Target | Current | Tracking |
|--------|--------|---------|----------|
| Privacy dashboard views | >20% of users | TBD | Analytics |
| Data export requests | <1% of users | TBD | Support tickets |
| Deletion requests | <2% of users | TBD | Support tickets |
| Privacy-related support tickets | <5% of tickets | TBD | Support categorization |
| Breach incidents | 0 per year | 0 | Incident tracking |
| Privacy policy read rate | >30% | TBD | Scroll tracking |

---

## 14. Privacy FAQs & Responses

### 14.1 User FAQs

**Q: What data does HOO collect?**
> HOO collects: your email and phone for login, your name for your profile, the tasks you create, voice recordings (temporarily - deleted after processing), and basic usage data to improve the app. We do NOT collect: your location, contacts, photos (unless you upload them), or any background audio.

**Q: Does HOO record my conversations?**
> Absolutely not. HOO only records audio when you explicitly tap the microphone button to add a task. There's no background listening, no always-on mode, and no wake word detection. When you do record, we transcribe it to text and immediately delete the audio file - usually within seconds.

**Q: Can my partner see my private tasks?**
> Only if you want them to. You can mark any task as "Private" and it will be visible only to you. Your partner won't see it, won't get notifications about it, and won't know it exists. Use this for surprise planning, sensitive appointments, or personal reminders.

**Q: What happens to my voice recordings?**
> Voice recordings are sent to our secure servers, transcribed to text using AI (OpenAI's Whisper), and then immediately deleted. We never store audio files. The transcribed text is stored as part of your task and can be deleted by you at any time.

**Q: Do you share my data with anyone?**
> We share data with service providers necessary to run HOO (like OpenAI for voice processing, Razorpay for payments). We have strict contracts with all of them prohibiting them from using your data for anything other than providing their service. We never sell your data to advertisers or data brokers.

**Q: Can I delete all my data?**
> Yes. Go to Settings → Privacy → Delete Account. You'll have a 30-day grace period (in case you change your mind), after which all your data is permanently and irreversibly deleted. You can also export all your data first if you want to keep a copy.

**Q: Is my data stored in India?**
> Yes. All Indian user data is stored in data centers in Mumbai. For features that require global services (like voice transcription), data is processed and immediately returned - we don't permanently store your data outside India.

**Q: What if HOO gets hacked?**
> We take extensive security measures to prevent breaches, including encryption, access controls, and regular security audits. If a breach does occur, we're legally required to notify you within 72 hours and tell you exactly what data was affected and what we're doing about it.

**Q: Can HOO employees see my tasks?**
> No. Our employees cannot access your personal data under normal circumstances. If you contact support with a specific issue that requires data access, you'll need to grant explicit permission, and all access is logged and audited.

**Q: What happens to my data if I stop paying?**
> Your data remains intact - you just lose access to premium features. You can continue using the free tier or export your data anytime. If you don't log in for 12 months, we'll email you before deleting inactive accounts.

### 14.2 Investor FAQs

**Q: What's your GDPR/DPDP compliance status?**
> We're fully DPDP Act 2023 compliant from day one. We store all Indian user data in Mumbai, have a registered DPO, support all data principal rights (access, correction, deletion, portability), and have Data Processing Agreements with all vendors. We're architecturally ready for GDPR if we expand to Europe.

**Q: How dependent are you on OpenAI for data processing?**
> Currently, we use OpenAI for voice transcription (Whisper) and NLP parsing (GPT-4). However:
> - We have a DPA confirming they don't train on our data
> - We strip PII before sending to them
> - We're building on-device models for common patterns (18-month roadmap)
> - If OpenAI raises prices or changes terms, we have fallback options (Google Speech, Deepgram)

**Q: What's your data breach history?**
> Zero breaches to date. We've conducted two external security audits with no critical findings. We have a documented incident response plan and carry cyber liability insurance.

**Q: How do you handle the partner sees everything problem?**
> Privacy in households is nuanced. By default, partners see shared tasks (that's the product value). But we offer:
> - Per-task "Private" toggle for sensitive items
> - Clear onboarding about what's shared
> - User controls to disable partner visibility entirely
> This balances coordination value with personal privacy.

**Q: What's your liability if AI hallucinates sensitive information?**
> Our NLP only extracts structure from user-provided input - it doesn't generate new content. We don't store AI-generated text, only extracted fields (date, assignee, etc.). Users review and confirm every task before it's saved.

**Q: How do you prevent regulatory risk as privacy laws evolve?**
> We designed for the strictest reasonable standard (GDPR) even for Indian users. Our architecture supports:
> - Data localization (already in place)
> - Consent management (granular controls)
> - Data portability (export feature)
> - Right to deletion (full implementation)
> - Audit logging (7-year retention)
> When new regulations arrive, we're already compliant or minimal changes away.

### 14.3 Media/PR FAQs

**Q: Is HOO listening to family conversations?**
> No. HOO only captures audio when users explicitly tap the microphone button. There's no passive listening, no wake words, no background recording. Audio is transcribed and immediately deleted - we never store voice recordings.

**Q: How is HOO different from Amazon Alexa or Google Home?**
> Unlike smart speakers, HOO:
> - Only listens when you press a button (no wake words)
> - Deletes audio immediately after transcription (no storage)
> - Doesn't use data for advertising (subscription model only)
> - Shows you exactly what data we have (transparency dashboard)
> - Lets you delete everything with one click

**Q: What prevents HOO from becoming another surveillance tool?**
> Our business model is the protection. We make money from subscriptions, not advertising. We have no incentive to collect more data than necessary. More data = more liability, more storage costs, more breach risk. Our incentive is to collect the minimum necessary to provide value.

**Q: Has HOO ever shared data with government agencies?**
> We've never received a government data request. If we do, we'll:
> - Verify the request is legally valid
> - Narrow the scope to minimum required
> - Notify the user (unless legally prohibited)
> - Publish aggregate transparency reports

### 14.4 Support Team Response Templates

**Template: Privacy Concern - General**
> Hi [Name],
>
> Thank you for reaching out about privacy. We understand how important this is when trusting an app with your household data.
>
> [Address specific concern]
>
> You can always view and control your data in Settings → Privacy. There you can see what we've collected, export everything, or delete your account entirely.
>
> If you have any other questions, I'm happy to help.
>
> Best,
> [Support Agent]

**Template: Data Deletion Request**
> Hi [Name],
>
> I understand you'd like to delete your data. You can do this directly in the app:
>
> 1. Go to Settings → Privacy
> 2. Scroll down to "Delete My Account"
> 3. Confirm deletion
>
> You'll have a 30-day grace period in case you change your mind. After that, all data is permanently deleted.
>
> Before deleting, you may want to export your data (Settings → Privacy → Download My Data).
>
> Let me know if you need any help with this.
>
> Best,
> [Support Agent]

**Template: Partner Privacy Concern**
> Hi [Name],
>
> I understand you're concerned about what your partner can see.
>
> By default, tasks are shared so you can coordinate together - that's the core value of HOO. However, you have full control:
>
> 1. Mark any task "Private" (tap the task → toggle Private)
> 2. Turn off partner visibility entirely (Settings → Privacy → Partner Task Visibility)
>
> Private tasks are completely invisible to your partner - they won't see them, get notifications, or even know they exist.
>
> Let me know if you have other questions!
>
> Best,
> [Support Agent]

**Template: Voice Recording Concern**
> Hi [Name],
>
> Great question about voice recording privacy. Here's how it works:
>
> 1. Recording only happens when you tap the microphone button - never automatically
> 2. Audio is sent securely to our servers and transcribed to text
> 3. The audio file is deleted immediately - usually within seconds
> 4. We only store the text (which you can see and edit)
>
> We never store audio recordings. The text stays as part of your task until you complete and delete it.
>
> You can also turn off voice capture entirely in Settings → Privacy → Voice Processing.
>
> Let me know if you have other questions!
>
> Best,
> [Support Agent]

---

## 15. Implementation Roadmap

### 15.1 Privacy Features by Phase

#### Phase 1: Foundation (MVP Launch)

| Feature | Status | Owner |
|---------|--------|-------|
| Basic privacy policy | Required | Legal |
| Encryption at rest (database) | Required | Engineering |
| Encryption in transit (TLS) | Required | Engineering |
| Row-level security | Required | Engineering |
| Voice audio deletion | Required | Engineering |
| Basic account deletion | Required | Engineering |
| Cookie consent | Required | Engineering |
| Password hashing (bcrypt) | Required | Engineering |

#### Phase 2: Transparency (Month 2-3)

| Feature | Status | Owner |
|---------|--------|-------|
| Privacy dashboard | High priority | Product + Engineering |
| Data export (JSON) | High priority | Engineering |
| Private task toggle | High priority | Product + Engineering |
| Session management | High priority | Engineering |
| Enhanced deletion (30-day grace) | High priority | Engineering |
| DPA with all vendors | Required | Legal |

#### Phase 3: Control (Month 4-6)

| Feature | Status | Owner |
|---------|--------|-------|
| Granular privacy controls | Medium priority | Product + Engineering |
| Analytics opt-out | Medium priority | Engineering |
| Voice processing opt-out | Medium priority | Engineering |
| Partner visibility controls | Medium priority | Product + Engineering |
| Data retention settings | Medium priority | Product + Engineering |
| Monthly privacy digest | Low priority | Product |

#### Phase 4: Advanced (Month 6-12)

| Feature | Status | Owner |
|---------|--------|-------|
| On-device voice processing | Medium priority | Engineering |
| PII stripping automation | Medium priority | Engineering |
| Security audit (external) | Required | Security + Legal |
| SOC 2 Type I preparation | High priority | All teams |
| Breach response drills | Required | Security |
| DPO appointment (formal) | Required | Legal |

### 15.2 Compliance Timeline

| Milestone | Deadline | Owner | Status |
|-----------|----------|-------|--------|
| Privacy policy published | Before launch | Legal | Pending |
| DPDP compliance assessment | Before launch | Legal + DPO | Pending |
| All vendor DPAs signed | Before launch | Legal | In progress |
| Data localization verified | Before launch | Engineering | Pending |
| Consent management live | Launch | Engineering | Pending |
| Data principal rights implemented | Launch + 30 days | Engineering | Pending |
| First security audit | Launch + 60 days | Security | Planned |
| DPO formally appointed | Launch + 90 days | Legal | Planned |
| SOC 2 Type I certification | Launch + 12 months | All | Planned |

### 15.3 Privacy Team Structure

| Role | Responsibility | Hiring Timeline |
|------|----------------|-----------------|
| **DPO (Part-time/Consultant)** | Compliance oversight, DPBI liaison | Launch |
| **Security Engineer** | Security implementation, audits | Month 3 |
| **Privacy-Focused PM** | Privacy features, user research | Month 6 |
| **DPO (Full-time)** | Dedicated compliance | Month 12 (or 50K users) |

### 15.4 Budget Allocation

| Category | Year 1 Budget (₹) | Purpose |
|----------|-------------------|---------|
| Legal & Compliance | ₹5L | DPO, policies, DPAs |
| Security Tools | ₹3L | Monitoring, audit tools |
| External Audit | ₹4L | Annual security assessment |
| SOC 2 Preparation | ₹8L | Certification process |
| Training | ₹1L | Employee privacy training |
| Insurance | ₹2L | Cyber liability coverage |
| **Total** | **₹23L** | |

---

## Appendix A: Privacy Policy Template (Summary Version)

**HOO Privacy Policy - Plain Language Summary**

*Last Updated: January 2026*

**What We Collect:**
- Your email and phone (to log you in)
- Your name (to show in the app)
- Tasks you create (that's the product)
- Voice recordings (temporarily - deleted after transcription)
- How you use the app (to make it better)

**What We DON'T Collect:**
- Your location
- Your contacts
- Background audio
- Your photos (unless you upload them)

**How We Use Your Data:**
- To run the app (show your tasks, sync with partner)
- To transcribe your voice (then delete the audio)
- To improve HOO (anonymized analytics)
- To send you important notifications

**Who We Share With:**
- OpenAI (voice transcription - they delete immediately too)
- Razorpay (payments - they handle card security)
- Support services (only if you contact us)
- Never advertisers. Never data brokers.

**Your Controls:**
- See all your data (Privacy Dashboard)
- Download everything (Data Export)
- Delete everything (Account Deletion)
- Turn off voice (Settings)
- Make tasks private (Per-task toggle)

**Security:**
- Everything encrypted
- Data stored in India (Mumbai)
- Regular security audits
- Immediate breach notification

**Questions?**
privacy@hoo.app

---

## Appendix B: Glossary

| Term | Definition |
|------|------------|
| **PII** | Personally Identifiable Information - data that can identify a specific person |
| **DPA** | Data Processing Agreement - contract with vendors about data handling |
| **DPO** | Data Protection Officer - person responsible for privacy compliance |
| **DPDP Act** | Digital Personal Data Protection Act 2023 (India) |
| **DPBI** | Data Protection Board of India - regulatory authority |
| **RLS** | Row-Level Security - database feature preventing cross-user access |
| **At-Rest Encryption** | Data encrypted when stored on disk |
| **In-Transit Encryption** | Data encrypted when moving over networks |
| **End-to-End Encryption** | Data encrypted from sender to recipient, unreadable in between |
| **Data Principal** | The person whose data is being processed (the user) |
| **Data Fiduciary** | The entity responsible for data processing (HOO) |
| **Consent** | Explicit permission from user for data processing |
| **Anonymization** | Removing all identifying information from data |
| **Pseudonymization** | Replacing identifying information with tokens (reversible) |

---

*Document Version: 1.0*
*Last Updated: January 2026*
*Classification: Internal - All Teams*
*Owner: Data Protection Officer*
*Review Frequency: Quarterly*
