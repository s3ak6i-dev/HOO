# HOO (Home Operations Officers)
## Complete Feature Specification

---

## Document Purpose

This document provides exhaustive specifications for every feature in the HOO platform. Each feature includes user stories, detailed requirements, acceptance criteria, edge cases, and technical considerations. This serves as the definitive reference for product, design, and engineering teams.

---

## Table of Contents

1. [Module 1: Ingestion Engine](#module-1-ingestion-engine)
2. [Module 2: Operations Engine](#module-2-operations-engine)
3. [Module 3: The Bridge](#module-3-the-bridge)
4. [Module 4: Relations Engine](#module-4-relations-engine)
5. [Module 5: Core Platform Features](#module-5-core-platform-features)
6. [Module 6: Settings & Configuration](#module-6-settings--configuration)
7. [Feature Priority Matrix](#feature-priority-matrix)

---

# Module 1: Ingestion Engine

*"The Brain" — Eliminate manual data entry through intelligent, passive capture*

---

## 1.1 Forwarding Hub

### Overview
A dedicated email address for each family that automatically processes forwarded emails, extracts actionable information, and creates appropriate tasks, events, and records.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| FH-01 | Parent | Forward school emails to HOO | I don't have to manually enter event dates and requirements |
| FH-02 | Partner | Forward medical appointment confirmations | Calendar entries are created automatically with all details |
| FH-03 | Home Manager | Forward bills and invoices | Payment reminders are set up without manual entry |
| FH-04 | User | See what HOO extracted before it's saved | I can correct any errors in AI interpretation |
| FH-05 | User | Forward travel itineraries | All trip details are organized in one place |

### Detailed Requirements

#### 1.1.1 Email Address Provisioning

| Requirement | Specification |
|-------------|---------------|
| Format | `{family-name}@hoo.ai` or `{custom-alias}@hoo.ai` |
| Uniqueness | Globally unique, first-come-first-served |
| Character limits | 3-30 characters, alphanumeric + hyphens |
| Reserved words | Block common terms (admin, support, help, etc.) |
| Change policy | Can be changed once per 90 days |

#### 1.1.2 Supported Email Content Types

| Content Type | Extracted Fields | Generated Actions |
|--------------|------------------|-------------------|
| **School Newsletter** | Event names, dates, times, locations, requirements (costume, food, money), deadlines | Calendar events, tasks with deadlines, shopping list items |
| **Medical Appointment** | Provider name, date, time, address, preparation instructions, forms needed | Calendar event with travel time, prep reminder tasks, document checklist |
| **Travel Itinerary** | Flight numbers, times, airports, hotel info, confirmation numbers, car rental details | Trip folder, calendar blocks, packing list trigger, document storage |
| **Birthday Invitation** | Child's name, date, time, venue, RSVP deadline, gift preferences, theme | Calendar event, RSVP reminder task, gift shopping task |
| **Utility Bill** | Provider, amount due, due date, account number | Finance record, payment reminder, budget categorization |
| **Receipt/Invoice** | Vendor, items, prices, date, payment method | Expense record, warranty tracking (if applicable), budget update |
| **Subscription Confirmation** | Service name, amount, billing cycle, renewal date | Subscription tracker entry, renewal reminder |
| **Event Ticket** | Event name, date, time, venue, seat info, barcode | Calendar event, ticket storage, reminder |
| **Prescription Notification** | Medication, pharmacy, ready date, refill info | Pickup task, refill reminder scheduling |
| **Service Appointment** | Provider, service type, date, time, address, cost estimate | Calendar event, payment prep, follow-up task |

#### 1.1.3 AI Processing Pipeline

```
┌─────────────────────────────────────────────────────────────────┐
│                    EMAIL PROCESSING PIPELINE                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. RECEIPT                                                      │
│     ├── Receive at {family}@hoo.ai                              │
│     ├── Validate sender (spam/phishing check)                   │
│     └── Queue for processing                                     │
│                                                                  │
│  2. EXTRACTION                                                   │
│     ├── Parse email body (HTML → text)                          │
│     ├── Extract attachments (PDF, images, ICS)                  │
│     ├── Process embedded images (OCR if needed)                 │
│     └── Consolidate all text content                            │
│                                                                  │
│  3. CLASSIFICATION                                               │
│     ├── LLM determines email type (school, medical, etc.)       │
│     ├── Confidence score assigned                               │
│     └── Route to appropriate extraction template                │
│                                                                  │
│  4. ENTITY EXTRACTION                                           │
│     ├── Dates and times (with timezone handling)                │
│     ├── Names (people, places, organizations)                   │
│     ├── Amounts (currency, quantities)                          │
│     ├── Locations (addresses, venues)                           │
│     └── Action items (explicit and implied)                     │
│                                                                  │
│  5. ACTION GENERATION                                           │
│     ├── Map entities to HOO objects (tasks, events, records)    │
│     ├── Assign to appropriate department                        │
│     ├── Determine DRI based on department rules                 │
│     ├── Set priorities and deadlines                            │
│     └── Identify dependencies                                   │
│                                                                  │
│  6. REVIEW QUEUE                                                │
│     ├── Present extraction summary to user                      │
│     ├── Allow edits before confirmation                         │
│     ├── Learn from corrections                                  │
│     └── Store original email for reference                      │
│                                                                  │
│  7. COMMIT                                                       │
│     ├── Create all objects in database                          │
│     ├── Send confirmation notification                          │
│     ├── Trigger any dependent workflows                         │
│     └── Archive processed email                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 1.1.4 Review & Confirmation Flow

| Confidence Level | User Experience |
|------------------|-----------------|
| **High (>90%)** | Auto-commit with notification: "Added: Emma's dentist appointment, March 15 at 2 PM" |
| **Medium (70-90%)** | Quick confirm: "Confirm: Soccer practice moved to Thursdays starting April 1?" [Confirm] [Edit] |
| **Low (<70%)** | Full review: "We found some information but need your help to organize it" [Review Details] |

#### 1.1.5 Error Handling

| Scenario | System Response |
|----------|-----------------|
| Unreadable attachment | "Couldn't read attached PDF. Please forward as text or try again." |
| No actionable content | "No tasks or events found. Save as reference note?" |
| Duplicate detection | "This appears similar to [existing item]. Update or create new?" |
| Spam/phishing detected | Silently discard, no notification |
| Processing failure | "Something went wrong. We've saved the email—try forwarding again or add manually." |

### Acceptance Criteria

- [ ] Family receives unique @hoo.ai email address upon signup
- [ ] Forwarded emails are processed within 60 seconds
- [ ] Extraction accuracy >85% for supported content types
- [ ] Users can review and edit extractions before commit
- [ ] Original emails are stored and accessible for 90 days
- [ ] System learns from user corrections over time
- [ ] Unsupported/unreadable emails generate helpful feedback

### Edge Cases

| Case | Handling |
|------|----------|
| Email in foreign language | Detect language, translate, process (support top 10 languages) |
| Multiple events in one email | Extract all, present as grouped items for review |
| Recurring event pattern | Detect recurrence, offer to create series |
| Conflicting information | Flag conflict, ask user to resolve |
| Very long email/newsletter | Summarize key action items, link to full text |

---

## 1.2 Voice Brain Dump

### Overview
Frictionless voice capture for thoughts, tasks, and information that surface throughout the day. Accessible via phone widget, smartwatch, and voice assistants.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| VB-01 | Parent cooking dinner | Quickly say "we're out of olive oil" | It's added to my shopping list without stopping what I'm doing |
| VB-02 | Partner driving | Tell HOO about a leaking faucet | A maintenance task is created for the right person |
| VB-03 | Home Manager | Rapid-fire dump multiple thoughts | I can clear my mental tabs in 30 seconds |
| VB-04 | User | Capture a thought via my Apple Watch | I don't need to pull out my phone |
| VB-05 | User | Say something vague and have HOO figure it out | I don't have to think about categorization |

### Detailed Requirements

#### 1.2.1 Access Methods

| Method | Trigger | Experience |
|--------|---------|------------|
| **iOS Widget** | Tap widget on home screen | Immediate recording, single tap to stop |
| **Android Widget** | Tap widget on home screen | Immediate recording, single tap to stop |
| **Apple Watch** | Complication tap or "Hey Siri, HOO" | Wrist-based capture, haptic confirmation |
| **Siri Shortcut** | "Hey Siri, tell HOO..." | Hands-free, conversational |
| **Alexa Skill** | "Alexa, tell HOO..." | Home speaker integration |
| **Google Assistant** | "Hey Google, tell HOO..." | Android/Home speaker integration |
| **In-App** | Floating microphone button | Full app context available |

#### 1.2.2 Voice Processing Pipeline

```
Voice Input
    ↓
Speech-to-Text (Whisper API / Native)
    ↓
Text Normalization
    ├── Fix transcription errors
    ├── Expand abbreviations
    └── Handle homophone disambiguation
    ↓
Intent Classification
    ├── Task creation
    ├── Event/reminder
    ├── Shopping item
    ├── Note/information
    ├── Question (search/query)
    └── Command (app action)
    ↓
Entity Extraction
    ├── Items (what)
    ├── People (who)
    ├── Dates/times (when)
    ├── Locations (where)
    └── Quantities (how much)
    ↓
Department Routing
    ├── Logistics
    ├── Sustenance
    ├── Facilities
    └── Finance
    ↓
DRI Assignment
    ↓
Object Creation
    ↓
Confirmation (audio or visual)
```

#### 1.2.3 Intent Examples & Routing

| Voice Input | Detected Intent | Department | Action Created |
|-------------|-----------------|------------|----------------|
| "We're out of milk" | Shopping item | Sustenance | Add "Milk" to shopping list |
| "The sink is leaking" | Maintenance task | Facilities | Task: "Fix leaking sink" → Facilities DRI |
| "Emma's concert is June 5th at 7pm" | Event | Logistics | Calendar: "Emma's concert" June 5, 7 PM |
| "Remind me to call the dentist tomorrow" | Reminder | Logistics | Task: "Call dentist" due tomorrow |
| "We spent too much on dining out" | Note/observation | Finance | Note attached to Finance dashboard |
| "Cancel Netflix" | Action task | Finance | Task: "Cancel Netflix subscription" |
| "Mom's birthday is coming up" | Planning trigger | Logistics | Task: "Plan Mom's birthday" with date context |
| "Buy a gift for Jake's party" | Shopping + event task | Sustenance | Task: "Buy gift for Jake" linked to party event |
| "The car needs an oil change" | Maintenance task | Facilities | Task: "Schedule oil change" |
| "We need to talk about summer camp" | Discussion flag | Logistics | Note: "Discuss summer camp" for weekly review |

#### 1.2.4 Rapid-Fire Mode

For clearing mental tabs quickly:

| Feature | Specification |
|---------|---------------|
| Trigger | "HOO, brain dump" or long-press widget |
| Behavior | Continuous listening with pause detection |
| Separation | 2-second pause = new item |
| Confirmation | Batch summary at end: "Got it: 5 items added" |
| Review | Optional immediate review or trust auto-processing |

**Example Session:**
> "Brain dump... we need paper towels... [pause]... call the plumber about the bathroom... [pause]... Emma's permission slip is due Friday... [pause]... schedule date night for Saturday... [pause]... done."

**Result:** 4 items created in appropriate categories

#### 1.2.5 Disambiguation & Clarification

| Ambiguity Type | System Response |
|----------------|-----------------|
| Unclear person | "Is this for you or [partner name]?" |
| Unclear timeline | "When should this be done by?" |
| Unclear department | Auto-assign to most likely, allow easy reassign |
| Multiple interpretations | "Did you mean [option A] or [option B]?" |

#### 1.2.6 Confirmation Feedback

| Context | Feedback Type |
|---------|---------------|
| Widget/In-app | Visual card showing created item |
| Voice assistant | Audio confirmation: "Added milk to your shopping list" |
| Apple Watch | Haptic tap + brief text |
| Driving mode | Audio only, no visual distraction |

### Acceptance Criteria

- [ ] Voice capture accessible within 1 tap/command from any context
- [ ] Transcription accuracy >95% in quiet environments
- [ ] Intent classification accuracy >90%
- [ ] Processing latency <3 seconds from end of speech
- [ ] Rapid-fire mode supports 10+ items in single session
- [ ] Works offline (queue for processing when connected)
- [ ] Confirmation appropriate to context (audio vs. visual)

### Edge Cases

| Case | Handling |
|------|----------|
| Background noise | Use noise cancellation, request repeat if confidence low |
| Accented speech | Support major accent variants, improve with usage |
| Interrupted capture | Save partial, allow continuation |
| Completely unclear | "I didn't catch that. Could you try again?" |
| Device offline | Save locally, process when connected, notify user |

---

## 1.3 Smart Scan (OCR)

### Overview
Camera-based capture that converts physical documents into structured digital data. Handles receipts, warranties, recipes, prescriptions, and handwritten notes.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| SS-01 | Shopper | Scan my grocery receipt | Expenses are tracked automatically |
| SS-02 | Home Manager | Scan product receipts | Warranties are tracked and I'm reminded before they expire |
| SS-03 | Cook | Scan a recipe from a magazine | Ingredients are added to my shopping list |
| SS-04 | Parent | Scan a prescription label | Refill reminders are set up automatically |
| SS-05 | User | Scan a handwritten note | My partner's scribbled reminder becomes a task |
| SS-06 | User | Scan a business card from a contractor | Their info is saved with context |

### Detailed Requirements

#### 1.3.1 Document Type Detection

| Document Type | Visual Cues | Extracted Data |
|---------------|-------------|----------------|
| **Grocery Receipt** | Store logo, itemized list, total | Store, date, items, prices, total, payment method |
| **Product Receipt** | Single/few items, higher prices | Item, price, store, date, SKU/serial if present |
| **Recipe** | Ingredients list, instructions, photo | Title, ingredients with quantities, steps, servings, time |
| **Prescription Label** | Pharmacy info, Rx number, drug name | Medication, dosage, frequency, refills, pharmacy, prescriber |
| **Handwritten Note** | Handwriting, informal format | Raw text, interpreted tasks/items |
| **Business Card** | Contact layout, logo | Name, company, phone, email, address, role |
| **Bill/Invoice** | Account number, amount due, due date | Provider, amount, due date, account number |
| **Warranty Card** | Product info, terms, registration | Product, purchase date, warranty period, registration details |

#### 1.3.2 Scanning Experience

```
┌─────────────────────────────────────────────────────────────────┐
│                      SCAN FLOW                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  1. CAPTURE                                                      │
│     ├── Open camera via app or widget                           │
│     ├── Auto-detect document edges                              │
│     ├── Guide overlay for alignment                             │
│     ├── Auto-capture when stable + in-frame                     │
│     └── Manual capture option                                   │
│                                                                  │
│  2. ENHANCE                                                      │
│     ├── Perspective correction                                  │
│     ├── Contrast/brightness optimization                        │
│     ├── Shadow removal                                          │
│     └── Crop to document                                        │
│                                                                  │
│  3. PROCESS                                                      │
│     ├── Document type detection                                 │
│     ├── OCR text extraction                                     │
│     ├── Layout analysis                                         │
│     └── Field mapping                                           │
│                                                                  │
│  4. STRUCTURE                                                    │
│     ├── Parse into appropriate schema                           │
│     ├── Validate extracted data                                 │
│     ├── Fill in inferred fields                                 │
│     └── Flag low-confidence extractions                         │
│                                                                  │
│  5. REVIEW                                                       │
│     ├── Show structured results                                 │
│     ├── Highlight editable fields                               │
│     ├── Allow corrections                                       │
│     └── Option to re-scan                                       │
│                                                                  │
│  6. COMMIT                                                       │
│     ├── Save to appropriate location                            │
│     ├── Create related tasks/reminders                          │
│     ├── Store original image                                    │
│     └── Confirm completion                                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 1.3.3 The Warranty Vault

**Purpose:** Never lose a warranty or miss a return window again.

| Feature | Specification |
|---------|---------------|
| **Return Window Tracking** | Extract purchase date, calculate return window (default 30 days, adjustable per store) |
| **Return Reminder** | Notify 3 days before return window closes |
| **Warranty Period** | Extract or manually set warranty duration |
| **Warranty Reminder** | Notify when approaching warranty end for high-value items |
| **Claim Support** | Store receipt image, product details, purchase proof for easy claims |
| **Product Registration** | Remind to register products that require it |

**Warranty Record Schema:**
```
{
  product_name: "Samsung TV 55\"",
  purchase_date: "2026-01-15",
  purchase_price: 799.99,
  store: "Best Buy",
  receipt_image: [stored reference],
  serial_number: "SN123456789",
  return_window: {
    days: 30,
    expires: "2026-02-14",
    reminder_sent: false
  },
  warranty: {
    type: "manufacturer",
    duration_months: 12,
    expires: "2027-01-15",
    extended_available: true
  },
  registration: {
    required: true,
    completed: false,
    deadline: "2026-02-15",
    url: "samsung.com/register"
  }
}
```

#### 1.3.4 Recipe Scanning

**Purpose:** Convert physical recipes to digital, generate shopping lists.

| Feature | Specification |
|---------|---------------|
| **Ingredient Extraction** | Parse ingredient list with quantities and units |
| **Shopping List Generation** | One-tap add all ingredients to shopping list |
| **Pantry Check** | Cross-reference with known inventory (if tracked) |
| **Scaling** | Adjust quantities for different serving sizes |
| **Meal Plan Integration** | Assign recipe to specific day/meal |
| **Instruction Formatting** | Clean up steps for easy following |

**Recipe Record Schema:**
```
{
  title: "Grandma's Lasagna",
  source: "scanned recipe card",
  source_image: [stored reference],
  servings: 8,
  prep_time_minutes: 30,
  cook_time_minutes: 60,
  ingredients: [
    { item: "ground beef", quantity: 1, unit: "lb" },
    { item: "lasagna noodles", quantity: 12, unit: "sheets" },
    { item: "ricotta cheese", quantity: 15, unit: "oz" },
    ...
  ],
  instructions: [
    "Preheat oven to 375°F",
    "Brown ground beef in large skillet...",
    ...
  ],
  tags: ["dinner", "italian", "family favorite"],
  last_made: null,
  rating: null
}
```

#### 1.3.5 Prescription Tracking

**Purpose:** Never miss a refill, track family medications.

| Feature | Specification |
|---------|---------------|
| **Medication Record** | Drug name, dosage, frequency, prescriber |
| **Refill Tracking** | Number of refills remaining, refill date |
| **Refill Reminder** | Notify when refill is due (based on days supply) |
| **Pharmacy Info** | Store pharmacy details for easy contact |
| **Interaction Awareness** | Flag if adding medication that may interact (future feature) |
| **Family View** | See all family members' medications in one place |

### Acceptance Criteria

- [ ] Document edge detection works in varied lighting
- [ ] OCR accuracy >90% for printed text, >80% for handwritten
- [ ] Document type correctly identified >85% of time
- [ ] Processing time <5 seconds for standard documents
- [ ] Warranty reminders sent at correct times
- [ ] Recipe ingredients accurately parsed with quantities
- [ ] Original images stored and retrievable
- [ ] Works offline (queue for processing)

### Edge Cases

| Case | Handling |
|------|----------|
| Blurry image | Prompt to re-scan with tips |
| Partial document | Extract what's visible, flag incomplete |
| Faded receipt | Enhance contrast, flag low confidence |
| Multi-page document | Support sequential scanning |
| Non-English text | Detect language, process accordingly |
| Unusual format | Fall back to general OCR, let user categorize |

---

## 1.4 Passive Bank Sync

### Overview
Secure, read-only connection to financial accounts that automatically tracks spending, detects subscriptions, and provides budget visibility without manual entry.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| BS-01 | Family | See our spending automatically categorized | We understand where money goes without tracking manually |
| BS-02 | Budget Manager | Know when bills are due | We never miss a payment |
| BS-03 | User | Be alerted about forgotten subscriptions | We can cancel things we don't use |
| BS-04 | Partner | See shared spending in one place | We're aligned on family finances |
| BS-05 | User | Trust that my data is secure | I feel safe connecting accounts |

### Detailed Requirements

#### 1.4.1 Connection Setup

| Step | Description |
|------|-------------|
| 1. Initiate | User selects "Connect Bank" in Finance settings |
| 2. Provider Selection | Choose bank from Plaid-supported institutions |
| 3. Authentication | Plaid Link handles secure bank login |
| 4. Account Selection | User chooses which accounts to sync |
| 5. Permission Review | Clear explanation of read-only access |
| 6. Confirmation | Connection established, initial sync begins |

#### 1.4.2 Synced Data

| Data Type | Details | Use in HOO |
|-----------|---------|------------|
| **Transactions** | Date, merchant, amount, category | Spending tracking, categorization |
| **Recurring Charges** | Identified subscriptions and bills | Subscription management, bill reminders |
| **Account Balances** | Current balance (optional) | Budget context |
| **Pending Transactions** | Authorized but not cleared | Real-time spending awareness |

#### 1.4.3 Automatic Categorization

| Category | Example Merchants | HOO Department |
|----------|-------------------|----------------|
| **Groceries** | Whole Foods, Kroger, Trader Joe's | Sustenance |
| **Restaurants** | Restaurants, food delivery | Sustenance |
| **Utilities** | Electric, gas, water, internet | Facilities |
| **Home Improvement** | Home Depot, Lowe's | Facilities |
| **Healthcare** | Pharmacies, doctors, hospitals | Logistics |
| **Childcare** | Daycares, schools, tutoring | Logistics |
| **Transportation** | Gas, parking, transit, rideshare | Logistics |
| **Subscriptions** | Netflix, Spotify, SaaS | Finance |
| **Shopping** | Amazon, Target, retail | Various |

#### 1.4.4 Subscription Detection

```
┌─────────────────────────────────────────────────────────────────┐
│                 SUBSCRIPTION MANAGEMENT                          │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  DETECTED SUBSCRIPTIONS                                         │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Netflix                              $15.99/month       │   │
│  │ Last charged: Jan 15 | Next: Feb 15                     │   │
│  │ Status: Active                        [Review] [Cancel] │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Spotify Family                       $16.99/month       │   │
│  │ Last charged: Jan 10 | Next: Feb 10                     │   │
│  │ Status: Active                        [Review] [Cancel] │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ ⚠️ Adobe Creative Cloud              $54.99/month       │   │
│  │ Last charged: Dec 15 | Next: Jan 15                     │   │
│  │ Status: UNUSED (no login 90+ days)    [Review] [Cancel] │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  Monthly subscription total: $87.97                             │
│  Annual projection: $1,055.64                                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 1.4.5 Bill Detection & Reminders

| Feature | Specification |
|---------|---------------|
| **Bill Identification** | Detect recurring charges that are bills (utilities, insurance, etc.) |
| **Due Date Inference** | Learn payment patterns to predict due dates |
| **Reminder Timing** | Notify 3 days before typical payment date |
| **Payment Confirmation** | Detect when bill is paid, mark complete |
| **Amount Variance** | Alert if bill is significantly different from usual |

#### 1.4.6 Spending Insights

| Insight Type | Example |
|--------------|---------|
| **Category Trend** | "Dining out spending up 30% vs. last month" |
| **Budget Warning** | "Grocery spending at 80% of budget with 10 days left" |
| **Unusual Transaction** | "Large purchase detected: $450 at Best Buy" |
| **Savings Opportunity** | "You have 3 streaming services totaling $45/month" |
| **Comparison** | "Spent $200 less on groceries than last month" |

#### 1.4.7 Privacy & Security

| Measure | Implementation |
|---------|----------------|
| **Read-Only Access** | Plaid connection cannot initiate transactions |
| **Encryption** | All financial data encrypted at rest (AES-256) |
| **Zero-Knowledge Option** | Process on-device, store only aggregates |
| **Revocation** | User can disconnect anytime, data deleted |
| **No Sharing** | Financial data never shared with third parties |
| **Audit Log** | User can see all access to their financial data |

### Acceptance Criteria

- [ ] Connect to 95%+ of major US banks via Plaid
- [ ] Transactions sync within 24 hours of posting
- [ ] Categorization accuracy >85%
- [ ] Subscription detection identifies >90% of recurring charges
- [ ] Bill reminders sent at appropriate times
- [ ] User can disconnect and delete data completely
- [ ] No transaction initiation capability

### Edge Cases

| Case | Handling |
|------|----------|
| Bank connection fails | Retry with clear error message, manual entry fallback |
| Uncategorizable transaction | Assign to "Uncategorized," prompt user to classify |
| Shared account, personal transaction | Allow marking transactions as "personal/exclude" |
| Subscription price change | Detect and notify of price change |
| Bank requires re-authentication | Notify user, provide easy re-link flow |

---

## 1.5 Predictive Inventory

### Overview
AI learns household consumption patterns and automatically adds items to shopping lists before they run out.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| PI-01 | Shopper | Have milk added to my list automatically | I never run out unexpectedly |
| PI-02 | Home Manager | Not think about household staples | They just appear on the list when needed |
| PI-03 | Parent | Have diapers added based on usage | We never have a diaper emergency |
| PI-04 | User | Adjust predictions that are wrong | The system learns my actual patterns |
| PI-05 | User | Disable predictions for some items | I control what's automatic |

### Detailed Requirements

#### 1.5.1 Pattern Learning

| Data Source | What's Learned |
|-------------|----------------|
| **Receipt Scans** | Items purchased, frequency, store, price |
| **Bank Transactions** | Grocery shopping frequency and spend |
| **Manual List Additions** | Items user adds manually |
| **Voice Captures** | "We're out of X" statements |
| **Completion Tracking** | When items are marked as bought |

#### 1.5.2 Prediction Algorithm

```
For each tracked item:

    1. Calculate purchase frequency
       └── Average days between purchases over last 6 months

    2. Determine consumption rate
       └── Quantity purchased ÷ days until next purchase

    3. Predict depletion date
       └── Last purchase date + (quantity × consumption rate)

    4. Set reminder threshold
       └── Depletion date - buffer days (default: 1-2 days)

    5. Add to "Quiet List" when threshold reached

    6. Learn from feedback
       └── If user removes: extend interval
       └── If user adds urgently: shorten interval
```

#### 1.5.3 The Quiet List

**Philosophy:** Predicted items appear without fanfare. No notification, no urgency—just there when you check your shopping list.

| Feature | Specification |
|---------|---------------|
| **Appearance** | Items appear in a "Suggested" section of shopping list |
| **Visual Treatment** | Slightly muted, distinguishable from manual adds |
| **Confirmation** | User can confirm (moves to main list) or dismiss |
| **Dismiss Behavior** | Snooze for this cycle or disable predictions for item |
| **Learning** | Dismissals and confirmations train the model |

#### 1.5.4 Tracked Item Categories

| Category | Example Items | Typical Cycle |
|----------|---------------|---------------|
| **Dairy** | Milk, eggs, butter, yogurt | 4-7 days |
| **Produce Staples** | Bananas, apples, onions | 5-10 days |
| **Pantry** | Bread, cereal, pasta | 7-14 days |
| **Household** | Toilet paper, paper towels, detergent | 14-30 days |
| **Personal Care** | Shampoo, toothpaste, razors | 30-60 days |
| **Pet Supplies** | Pet food, litter | 14-30 days |
| **Baby Items** | Diapers, wipes, formula | 7-14 days |

#### 1.5.5 Prediction Confidence

| Confidence Level | Behavior |
|------------------|----------|
| **High (>80%)** | Add to Quiet List automatically |
| **Medium (50-80%)** | Add with "?" indicator, lower priority |
| **Low (<50%)** | Don't add, continue learning |

#### 1.5.6 User Controls

| Control | Options |
|---------|---------|
| **Item-Level Toggle** | Enable/disable predictions per item |
| **Adjust Frequency** | "I buy this more/less often" |
| **Pause Predictions** | Temporarily disable (e.g., during vacation) |
| **Global Toggle** | Enable/disable all predictive inventory |
| **Store Preference** | Predict based on specific store visits |

### Acceptance Criteria

- [ ] System begins making predictions after 3+ purchases of an item
- [ ] Prediction timing accuracy within 2 days for established patterns
- [ ] Quiet List items distinguishable from manual additions
- [ ] User can dismiss or confirm predictions easily
- [ ] System learns from user feedback within 2-3 cycles
- [ ] Users can disable predictions globally or per-item

### Edge Cases

| Case | Handling |
|------|----------|
| Item bought for special occasion | Allow marking as "one-time," exclude from learning |
| Seasonal items | Detect seasonality, adjust predictions |
| Store brand vs. name brand | Treat as same item or separate (user choice) |
| Household size change | Prompt for recalibration |
| User on diet/lifestyle change | Allow "pause learning" for category |

---

# Module 2: Operations Engine

*"The Dashboard" — Visualize and manage household work*

---

## 2.1 Departmental Portfolios

### Overview
Organize all household operations into four logical departments, each with its own task queue, health metrics, and ownership model.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| DP-01 | Partner | See all kitchen/food tasks in one place | I can manage meals and groceries efficiently |
| DP-02 | Home Manager | Know the status of home maintenance | Nothing falls through the cracks |
| DP-03 | User | Understand which areas need attention | I can prioritize my effort |
| DP-04 | Partner | Have clear ownership of departments | We don't duplicate effort or drop balls |
| DP-05 | User | See history of completed work | I can track patterns and feel accomplished |

### Detailed Requirements

#### 2.1.1 The Four Departments

**LOGISTICS**
| Aspect | Details |
|--------|---------|
| **Scope** | Schedules, appointments, school, activities, travel, transportation, events |
| **Examples** | Doctor appointments, soccer practice, school events, vacation planning, car maintenance scheduling |
| **Key Metrics** | Upcoming events this week, conflicts detected, tasks due |
| **Integrations** | Calendar sync, school portal, travel apps |

**SUSTENANCE**
| Aspect | Details |
|--------|---------|
| **Scope** | Food, groceries, meal planning, nutrition, kitchen supplies |
| **Examples** | Grocery shopping, meal prep, lunch packing, recipe management, dietary tracking |
| **Key Metrics** | Meals planned this week, shopping list items, budget vs. spend |
| **Integrations** | Receipt scanning, bank sync (grocery category), recipe apps |

**FACILITIES**
| Aspect | Details |
|--------|---------|
| **Scope** | Home maintenance, cleaning, repairs, improvements, yard, vehicles |
| **Examples** | Plumber calls, lawn care, cleaning schedule, appliance maintenance, home repairs |
| **Key Metrics** | Overdue maintenance, scheduled services, repair requests pending |
| **Integrations** | Service provider contacts, warranty vault, maintenance schedules |

**FINANCE**
| Aspect | Details |
|--------|---------|
| **Scope** | Bills, budget, savings, subscriptions, taxes, insurance, financial planning |
| **Examples** | Bill payment, budget review, subscription management, tax prep, insurance renewals |
| **Key Metrics** | Bills due soon, budget status, subscription total, savings progress |
| **Integrations** | Bank sync, bill detection, subscription tracking |

#### 2.1.2 Department Dashboard View

```
┌─────────────────────────────────────────────────────────────────┐
│  FACILITIES                                    DRI: Partner A   │
│  Status: ⚠️ ATTENTION NEEDED                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  QUICK STATS                                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐            │
│  │ 🔴 2         │ │ 🟡 3         │ │ 🟢 5         │            │
│  │ Overdue      │ │ Due Soon     │ │ On Track     │            │
│  └──────────────┘ └──────────────┘ └──────────────┘            │
│                                                                  │
│  PRIORITY TASKS                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🔴 Fix leaking sink                        Overdue 3d   │   │
│  │    DRI: Partner A | Created from voice capture          │   │
│  │    [Mark Complete] [Reassign] [Snooze]                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🔴 Schedule HVAC maintenance               Overdue 1d   │   │
│  │    DRI: Partner A | Recurring annual task               │   │
│  │    [Mark Complete] [Reassign] [Snooze]                  │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  UPCOMING MAINTENANCE                                           │
│  • Air filter replacement - Due in 5 days                      │
│  • Lawn service scheduled - Saturday 9 AM                      │
│  • Gutter cleaning - Due next month                            │
│                                                                  │
│  [View All Tasks] [Add Task] [Department Settings]              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 2.1.3 Department Status Indicators

| Status | Criteria | Visual |
|--------|----------|--------|
| **On Track** | No overdue tasks, <3 due within 48 hrs | 🟢 Green |
| **Attention Needed** | 1-2 overdue OR >5 due within 48 hrs | 🟡 Yellow |
| **Critical** | >2 overdue OR urgent items unaddressed | 🔴 Red |

#### 2.1.4 Task Properties

| Property | Description | Options |
|----------|-------------|---------|
| **Title** | Brief description | Free text |
| **Department** | Which portfolio | Logistics, Sustenance, Facilities, Finance |
| **DRI** | Responsible individual | Partner A, Partner B, Shared, Unassigned |
| **Priority** | Urgency level | Critical, High, Normal, Low |
| **Due Date** | When it should be done | Date/time or "Whenever" |
| **Recurrence** | Repeat pattern | None, Daily, Weekly, Monthly, Yearly, Custom |
| **Source** | How task was created | Manual, Email, Voice, Scan, Predicted, System |
| **Context** | Additional information | Free text, links, attached files |
| **Dependencies** | Blocked by other tasks | Link to blocking tasks |
| **Estimated Time** | How long it takes | Minutes selection |
| **Actual Time** | Tracked on completion | Auto or manual entry |

#### 2.1.5 Recurring Task Templates

| Department | Common Recurring Tasks |
|------------|------------------------|
| **Logistics** | Weekly schedule review, Monthly calendar audit, Annual appointment scheduling |
| **Sustenance** | Weekly meal planning, Bi-weekly grocery run, Monthly pantry inventory |
| **Facilities** | Weekly cleaning tasks, Monthly maintenance checks, Seasonal tasks (HVAC, gutters) |
| **Finance** | Monthly budget review, Quarterly subscription audit, Annual tax prep, Insurance renewals |

### Acceptance Criteria

- [ ] All four departments visible from main dashboard
- [ ] Status accurately reflects task states
- [ ] Tasks correctly routed to departments
- [ ] DRI clearly shown for each task
- [ ] Overdue tasks prominently highlighted
- [ ] Department history accessible
- [ ] Easy navigation between departments

---

## 2.2 DRI (Directly Responsible Individual) Model

### Overview
Clear ownership model where every task and department has exactly one person responsible, eliminating "I thought you were doing it" confusion.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| DR-01 | Partner | Know exactly what I'm responsible for | I can focus on my tasks without confusion |
| DR-02 | Home Manager | Assign tasks to the right person | Work gets done by whoever should do it |
| DR-03 | User | Easily reassign tasks when needed | Flexibility when circumstances change |
| DR-04 | Partner | See my partner's load | I can offer help when they're overwhelmed |
| DR-05 | User | Have defaults that make sense | I don't have to assign every single task |

### Detailed Requirements

#### 2.2.1 DRI Assignment Levels

| Level | Description | Behavior |
|-------|-------------|----------|
| **Department Default** | Each department has a default owner | New tasks auto-assign to department DRI |
| **Task Override** | Individual tasks can have different DRI | Overrides department default |
| **Shared** | Both partners responsible | Notifications to both, either can complete |
| **Unassigned** | No DRI yet | Flagged for assignment, included in both views |

#### 2.2.2 Default DRI Configuration

```
┌─────────────────────────────────────────────────────────────────┐
│  DEPARTMENT OWNERSHIP SETTINGS                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  LOGISTICS                                                      │
│  Default DRI: [Partner B ▼]                                     │
│  "All scheduling, appointments, and coordination"               │
│                                                                  │
│  SUSTENANCE                                                     │
│  Default DRI: [Partner B ▼]                                     │
│  "Groceries, meals, and kitchen management"                     │
│                                                                  │
│  FACILITIES                                                     │
│  Default DRI: [Partner A ▼]                                     │
│  "Home maintenance, repairs, and cleaning oversight"            │
│                                                                  │
│  FINANCE                                                        │
│  Default DRI: [Shared ▼]                                        │
│  "Bills, budget, and financial planning"                        │
│                                                                  │
│  [Save Changes]                                                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 2.2.3 Task-Level Reassignment

| Action | Trigger | Result |
|--------|---------|--------|
| **Reassign** | Tap DRI on task | Select new DRI, optional message |
| **Volunteer** | View partner's task | "I'll take this" button |
| **Request Help** | On own task | Send request to partner with context |
| **Auto-Suggest** | Load imbalance detected | "Suggest reassigning 2 tasks to Partner A" |

#### 2.2.4 DRI Notifications

| Event | Notification |
|-------|--------------|
| Assigned new task | "New task assigned: [title] - Due [date]" |
| Task reassigned to you | "[Partner] assigned you: [title]" |
| Task reassigned away | "[title] reassigned to [Partner]" |
| Task due soon | "Due today: [title]" |
| Task overdue | "Overdue: [title] - [X days]" |

#### 2.2.5 Accountability View

Each partner can see:
- Tasks assigned to them
- Tasks assigned to partner (read-only, no edit)
- Shared tasks
- Unassigned tasks (both can claim)
- Completed tasks (both visible)

### Acceptance Criteria

- [ ] Every task has exactly one DRI (or explicitly "Shared")
- [ ] Department defaults configurable per family
- [ ] New tasks auto-assign to department DRI
- [ ] Easy one-tap reassignment
- [ ] Both partners see each other's tasks (no editing)
- [ ] Unassigned tasks visible to both
- [ ] DRI visible on all task displays

---

## 2.3 Master Pulse Calendar

### Overview
Unified calendar view merging work schedules, family events, and household tasks with automatic conflict detection and resolution suggestions.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| PC-01 | Partner | See both work calendars in one place | I know when we're both busy |
| PC-02 | Parent | See kids' activities alongside our schedules | I can spot coverage gaps |
| PC-03 | Home Manager | Know when tasks conflict with events | I can plan accordingly |
| PC-04 | User | Be alerted to scheduling conflicts | We can resolve them proactively |
| PC-05 | Partner | Get suggestions for conflict resolution | I don't have to figure it out alone |

### Detailed Requirements

#### 2.3.1 Calendar Sources

| Source | Data | Sync Frequency |
|--------|------|----------------|
| **Partner A Work** | Google/Outlook calendar | Real-time |
| **Partner B Work** | Google/Outlook calendar | Real-time |
| **Kids' Calendars** | School portal, activity calendars | Daily |
| **HOO Events** | Extracted from emails, created manually | Immediate |
| **Household Tasks** | Tasks with due dates | Immediate |
| **Recurring Items** | Maintenance schedules, regular tasks | Immediate |

#### 2.3.2 Calendar Views

| View | Description |
|------|-------------|
| **Day** | Detailed hourly view of single day |
| **Week** | 7-day overview, all family members |
| **Month** | High-level monthly view with dots for events |
| **Agenda** | Scrolling list of upcoming events |
| **Conflict** | Filtered view showing only conflicts |

#### 2.3.3 Conflict Detection

```
┌─────────────────────────────────────────────────────────────────┐
│  CONFLICTS DETECTED                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ⚠️ TUESDAY, JANUARY 21                                         │
│                                                                  │
│  CONFLICT: No coverage for school pickup                        │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 2:30 PM  Partner A: Client meeting (until 4:00)        │   │
│  │ 2:30 PM  Partner B: Doctor appointment (until 3:30)    │   │
│  │ 3:00 PM  School pickup required                         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
│  SUGGESTIONS:                                                   │
│  • Partner B's appointment ends at 3:30 - could do late pickup │
│  • Request early release from school (before 2:30)             │
│  • Grandma is usually available Tuesdays (notify?)             │
│  • Backup sitter Sarah: last used 2 weeks ago (contact?)       │
│                                                                  │
│  [Resolve] [Snooze] [Mark Resolved]                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 2.3.4 Conflict Types

| Type | Detection Logic | Severity |
|------|-----------------|----------|
| **Direct Overlap** | Two required events at same time | High |
| **Coverage Gap** | Child needs supervision, no parent available | Critical |
| **Capacity Overload** | >5 commitments in single day | Medium |
| **Travel Conflict** | Not enough time between locations | High |
| **Rest Violation** | No breaks in 8+ hour span | Medium |
| **Recurring Conflict** | Same conflict repeating weekly | Medium |

#### 2.3.5 Resolution Suggestions

| Conflict Type | Possible Suggestions |
|---------------|----------------------|
| **Coverage Gap** | Identify available extended family, suggest backup sitters, recommend schedule change |
| **Direct Overlap** | Suggest rescheduling one event, identify which is more flexible |
| **Capacity Overload** | Recommend moving non-urgent items, suggest declining optional events |
| **Travel Conflict** | Calculate required travel time, suggest departure time, recommend virtual option |

#### 2.3.6 Calendar Intelligence

| Feature | Description |
|---------|-------------|
| **Auto-Travel Time** | Add travel buffers between events with different locations |
| **Prep Time** | Add preparation reminders before important events |
| **Debrief Time** | Block time after intense events for decompression |
| **Pattern Detection** | Notice recurring scheduling issues |
| **Optimization** | Suggest better times for flexible events |

### Acceptance Criteria

- [ ] All calendar sources sync and display correctly
- [ ] Conflicts detected within 24 hours of creation
- [ ] Conflict alerts sent to relevant partners
- [ ] Suggestions provided for all detected conflicts
- [ ] Easy resolution workflow from conflict view
- [ ] Travel time auto-calculated for events with locations
- [ ] Filter views available (by person, by type, conflicts only)

---

## 2.4 Capacity Heatmap

### Overview
Visual representation of each partner's current load across professional, domestic, and personal dimensions with automatic load-balancing suggestions.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| CH-01 | Partner | See my current load at a glance | I know how much bandwidth I have |
| CH-02 | User | See my partner's load | I can understand their capacity |
| CH-03 | Home Manager | Get suggestions when loads are imbalanced | We can discuss redistribution |
| CH-04 | Partner | See trends over time | I can identify chronic imbalances |
| CH-05 | User | Input my energy level | The system accounts for how I'm feeling |

### Detailed Requirements

#### 2.4.1 Capacity Components

| Component | Source | Weight |
|-----------|--------|--------|
| **Professional** | Work calendar events, meeting density | 40% |
| **Domestic** | Open HOO tasks, task time estimates | 35% |
| **Childcare** | Time as sole responsible adult | 15% |
| **Personal** | Self-reported energy, rest indicators | 10% |

#### 2.4.2 Capacity Calculation

```
Daily Capacity Score (0-100%):

Professional Load:
    = (Hours in meetings + Focus blocks) / 10 hours

Domestic Load:
    = Sum of (Task estimates) / 4 hours

Childcare Load:
    = Hours as sole responsible adult / 8 hours

Energy Modifier:
    = Self-reported (1-5 scale) / 5

Total Load:
    = (Professional × 0.4) + (Domestic × 0.35) + (Childcare × 0.15)
    Adjusted by Energy Modifier

Status:
    < 60%  = Available
    60-80% = Moderate
    80-100% = High Intensity
    > 100% = Overloaded
```

#### 2.4.3 Heatmap Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│  WEEKLY CAPACITY HEATMAP                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│           Mon    Tue    Wed    Thu    Fri    Sat    Sun         │
│                                                                  │
│  Partner  ████   ████   ████   ████   ████   ████   ████        │
│     A     85%    90%    75%    95%    80%    40%    30%         │
│           High   High   Med    Over   High   Low    Low         │
│                                                                  │
│  Partner  ████   ████   ████   ████   ████   ████   ████        │
│     B     70%    85%    90%    80%    75%    60%    50%         │
│           Med    High   High   High   Med    Med    Med         │
│                                                                  │
│  WEEKLY SUMMARY                                                 │
│  Partner A: Average 70% | Peak Thursday                        │
│  Partner B: Average 73% | Peak Wednesday                        │
│  Balance: Within 5% ✓                                           │
│                                                                  │
│  RECOMMENDATIONS                                                │
│  • Thursday: Partner A overloaded, shift dinner prep to B      │
│  • Wednesday: Partner B at peak, A has capacity for pickup     │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 2.4.4 Load-Shift Suggestions

| Trigger | Suggestion Format |
|---------|-------------------|
| Single day overload | "Partner A is at 120% Thursday. Suggest: Move [task] to Wednesday or reassign to Partner B" |
| Multi-day imbalance | "Partner B has been at elevated load for 5 days. Suggest: Partner A take [specific tasks]" |
| Chronic imbalance | "Over the past month, Partner B averaged 20% more load. Review department assignments?" |
| Upcoming crunch | "Next week looks intense for both. Suggest: Order meal kits, defer non-urgent maintenance" |

#### 2.4.5 Energy Check-In

Optional daily prompt for self-reported status:

```
┌─────────────────────────────────────────────────────────────────┐
│  MORNING CHECK-IN                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  How are you feeling today?                                     │
│                                                                  │
│  😫  😕  😐  🙂  😊                                              │
│  1    2    3    4    5                                          │
│                                                                  │
│  [Skip for today]                                               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

| Rating | Effect |
|--------|--------|
| 1-2 | Capacity reduced 20%, partner notified "low energy day" |
| 3 | Normal capacity |
| 4-5 | Capacity increased 10%, good day for extra tasks |

### Acceptance Criteria

- [ ] Capacity calculated accurately from all inputs
- [ ] Visual heatmap updates in real-time
- [ ] Both partners visible in comparison view
- [ ] Load-shift suggestions generated automatically
- [ ] Energy check-in optional but integrated
- [ ] Historical trends viewable (weekly, monthly)
- [ ] Suggestions are specific and actionable

---

# Module 3: The Bridge

*"The Handover" — Smooth transitions between work and home*

---

## 3.1 Shift-Change Briefing

### Overview
Automated status update sent to the working partner as they transition home, providing context on household status, partner energy, and priority tasks.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| SC-01 | Working Partner | Know the home situation before I arrive | I can mentally prepare and plan |
| SC-02 | Home Manager | Have my partner briefed automatically | I don't have to explain everything when they walk in |
| SC-03 | Partner | Know my partner's energy level | I can calibrate my support |
| SC-04 | User | Receive briefing in the car | I can listen hands-free while driving |
| SC-05 | User | Control when briefings are sent | They fit my actual schedule |

### Detailed Requirements

#### 3.1.1 Briefing Triggers

| Trigger | Configuration |
|---------|---------------|
| **Geofence** | When device enters X-mile radius of home (configurable) |
| **Time-Based** | At set time daily (e.g., 5:30 PM) |
| **Calendar-Based** | When last meeting of day ends |
| **Manual** | Either partner can trigger on-demand |
| **Workday End Detection** | When laptop closes (if integrated) |

#### 3.1.2 Briefing Content

```
┌─────────────────────────────────────────────────────────────────┐
│  SHIFT-CHANGE BRIEFING                                          │
│  Tuesday, January 21, 2026 | 5:45 PM                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🏠 HOME STATUS                                                  │
│  ────────────────                                               │
│  Overall: ⚠️ Elevated (busier than usual)                       │
│                                                                  │
│  👤 PARTNER STATUS                                              │
│  ────────────────                                               │
│  [Partner Name] Energy: 25% (Low - long day)                    │
│  Active since: 6:30 AM                                          │
│  Recommendation: Extra support appreciated                      │
│                                                                  │
│  📋 YOUR SHIFT PRIORITIES                                       │
│  ────────────────                                               │
│  1. 🔴 Kitchen reset (dishes from dinner prep)                  │
│  2. 🔴 Kids' bath and bedtime routine (starts 7:30)             │
│  3. 🟡 Sign permission slip (due tomorrow)                      │
│                                                                  │
│  📝 CONTEXT NOTES                                               │
│  ────────────────                                               │
│  • Emma had a rough day at school - needs extra attention       │
│  • Dishwasher running, done by 6:30                             │
│  • Tomorrow: Field trip early departure (6:45 AM)               │
│                                                                  │
│  ✅ ALREADY HANDLED                                             │
│  ────────────────                                               │
│  • Dinner is ready (warming in oven)                            │
│  • Lunches prepped for tomorrow                                 │
│  • Trash ready to go out (quick win!)                          │
│                                                                  │
│  ────────────────                                               │
│  Welcome home. 🏠                                                │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 3.1.3 Audio Briefing Script

For hands-free consumption:

> "Good evening. Here's your shift-change briefing for Tuesday.
>
> Home status is elevated today—busier than usual.
>
> [Partner name] has been going since 6:30 this morning and is at about 25% energy. Some extra support would help.
>
> You have three priorities for your shift: First, kitchen reset—there are dishes from dinner prep. Second, bath and bedtime routine starting at 7:30. Third, sign Emma's permission slip—it's due tomorrow.
>
> A few things to know: Emma had a rough day at school and could use extra attention. The dishwasher is running and will be done by 6:30. Also, tomorrow is the field trip with an early departure at 6:45 AM.
>
> The good news: Dinner is ready and warming in the oven, lunches are already prepped, and the trash is ready to go out if you want a quick win.
>
> Welcome home."

**Duration target:** 45-60 seconds

#### 3.1.4 Briefing Customization

| Setting | Options |
|---------|---------|
| **Format Preference** | Text card, Audio, Both |
| **Trigger Preference** | Geofence, Time, Calendar, Manual only |
| **Detail Level** | Brief (priorities only), Standard, Detailed |
| **Include Partner Energy** | Yes/No |
| **Include Context Notes** | Yes/No |
| **Include "Already Handled"** | Yes/No |

#### 3.1.5 Partner Input for Briefing

Home partner can contribute context:

| Input | How |
|-------|-----|
| **Energy Level** | Quick tap (1-5) or auto-inferred from activity |
| **Context Notes** | Voice or text: "Emma had a hard day" |
| **Priority Flags** | Mark specific tasks as "shift priorities" |
| **Already Done** | Complete tasks, auto-populates "handled" section |

### Acceptance Criteria

- [ ] Briefing delivered via configured trigger
- [ ] Audio version plays clearly in car/hands-free
- [ ] Briefing content accurate to current state
- [ ] Partner energy reflected if provided
- [ ] Customizable per user preferences
- [ ] Delivery confirmed to sender
- [ ] Quick-acknowledge option for recipient

---

## 3.2 Geofenced Delegations

### Overview
Location-aware task surfacing that presents relevant tasks when a partner is near a store, school, or other location where tasks can be completed.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| GD-01 | Partner driving | Be reminded of the shopping list near the grocery store | I can stop if convenient |
| GD-02 | Parent near school | Remember the permission slip is due | I can drop it off while there |
| GD-03 | User | Not be bombarded with notifications | I only see relevant, timely suggestions |
| GD-04 | Partner | Dismiss suggestions I can't act on | They don't keep appearing |
| GD-05 | User | See the full list when triggered | I can handle multiple items if I stop |

### Detailed Requirements

#### 3.2.1 Location Categories

| Category | Example Locations | Triggered Tasks |
|----------|-------------------|-----------------|
| **Grocery** | Whole Foods, Kroger, Trader Joe's | Shopping list items |
| **Pharmacy** | CVS, Walgreens, Rite Aid | Prescription pickups, health supplies |
| **Hardware** | Home Depot, Lowe's, Ace | Maintenance supplies, repair items |
| **School** | Kids' schools | Permission slips, pickups, drop-offs |
| **Dry Cleaner** | Known dry cleaning locations | Pickup/drop-off clothes |
| **Gas Station** | Fuel locations | Low fuel reminder (if car integrated) |
| **Bank** | Branch locations | Deposits, specific banking tasks |
| **Post Office** | USPS, UPS, FedEx | Shipping, mail tasks |
| **Custom** | User-defined locations | User-specified tasks |

#### 3.2.2 Geofence Configuration

```
┌─────────────────────────────────────────────────────────────────┐
│  GEOFENCE SETTINGS                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  LOCATION TRIGGERS                                              │
│                                                                  │
│  ☑️ Grocery Stores                                              │
│     Trigger radius: [0.25 miles ▼]                              │
│     Notification: Shopping list available                       │
│                                                                  │
│  ☑️ Pharmacy                                                    │
│     Trigger radius: [0.1 miles ▼]                               │
│     Notification: Prescription/health items                     │
│                                                                  │
│  ☑️ Kids' School                                                │
│     📍 Lincoln Elementary - 123 School St                       │
│     Trigger radius: [0.1 miles ▼]                               │
│     Notification: School-related tasks                          │
│                                                                  │
│  ☐ Hardware Stores (disabled)                                   │
│                                                                  │
│  [+ Add Custom Location]                                        │
│                                                                  │
│  QUIET HOURS                                                    │
│  Don't notify between: [9 PM ▼] and [7 AM ▼]                   │
│                                                                  │
│  FREQUENCY LIMIT                                                │
│  Max notifications per location per day: [2 ▼]                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 3.2.3 Smart Notification Logic

| Factor | Logic |
|--------|-------|
| **Task Urgency** | Urgent tasks always trigger; low-priority only if convenient |
| **Time of Day** | No triggers during quiet hours or unlikely shopping times |
| **Recent Triggers** | Limit repeated notifications for same location |
| **User Response History** | Reduce triggers if user consistently dismisses |
| **Current Activity** | Don't interrupt if in meeting or marked busy |
| **Task DRI** | Only trigger for tasks assigned to this user |
| **Partner Location** | Don't trigger if partner is already at location |

#### 3.2.4 Notification Flow

```
User enters geofence
    ↓
Check for relevant tasks
    ↓
Apply smart notification logic
    ↓
If passes all checks:
    ↓
┌─────────────────────────────────────────────────────────────────┐
│  📍 HOO: You're near Whole Foods                                │
│                                                                  │
│  4 items on your shopping list:                                 │
│  • Milk                                                         │
│  • Bread                                                        │
│  • Eggs                                                         │
│  • Olive oil                                                    │
│                                                                  │
│  [Open List]  [Not Now]  [Stop for Today]                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 3.2.5 User Response Handling

| Response | Action |
|----------|--------|
| **Open List** | Display full shopping list with check-off capability |
| **Not Now** | Dismiss, may re-trigger at next qualified location |
| **Stop for Today** | No more triggers for this category today |
| **Complete** | Mark items as purchased, clear from list |
| **Ignore** | Auto-dismiss after 5 minutes, count as "not acted on" |

### Acceptance Criteria

- [ ] Geofences trigger accurately at configured radius
- [ ] Only relevant tasks surface for location type
- [ ] Smart logic prevents notification fatigue
- [ ] User can easily act on or dismiss suggestions
- [ ] Quiet hours respected
- [ ] Custom locations configurable
- [ ] Battery impact minimal (<5% daily)

---

## 3.3 Accountability Heatmap

### Overview
Visual representation of contribution hours across professional and domestic work, making invisible labor visible without enabling scorekeeping.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| AH-01 | Home Manager | See my domestic work quantified | My contribution is visible and validated |
| AH-02 | Working Partner | Understand the full picture of household labor | I appreciate what my partner does |
| AH-03 | Couple | Have data for discussions about balance | Conversations are grounded in facts |
| AH-04 | User | Not have this used against me | It's for visibility, not ammunition |
| AH-05 | User | See trends over time | I can identify chronic imbalances |

### Detailed Requirements

#### 3.3.1 Tracked Categories

| Category | What's Measured | How |
|----------|-----------------|-----|
| **Professional Work** | Hours in work activities | Calendar sync (meetings, focus blocks) |
| **Domestic Tasks** | Time on household tasks | Task completion with time estimates |
| **Childcare (Active)** | Engaged childcare time | Marked activities, sole-adult periods |
| **Childcare (Availability)** | On-call while partner works | Calendar inference |
| **Household Admin** | Planning, research, coordination | Estimated based on task types |
| **Personal Time** | Rest, hobbies, self-care | Unmarked time outside other categories |

#### 3.3.2 Weekly Summary View

```
┌─────────────────────────────────────────────────────────────────┐
│  WEEKLY CONTRIBUTION SUMMARY                                    │
│  Week of January 13-19, 2026                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│                    PARTNER A          PARTNER B                 │
│                    ─────────          ─────────                 │
│  Professional:     45.0 hrs           4.0 hrs                  │
│  Domestic Tasks:    8.5 hrs          32.0 hrs                  │
│  Active Childcare:  6.0 hrs          28.0 hrs                  │
│  Household Admin:   2.0 hrs           8.0 hrs                  │
│                    ─────────          ─────────                 │
│  TOTAL TRACKED:    61.5 hrs          72.0 hrs                  │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  📊 VISUALIZATION                                               │
│                                                                  │
│  Partner A  [████████████████████░░░░░░░░░░]  Professional     │
│             [███░░░░░░░░░░░░░░░░░░░░░░░░░░░]  Domestic         │
│                                                                  │
│  Partner B  [██░░░░░░░░░░░░░░░░░░░░░░░░░░░░]  Professional     │
│             [██████████████████████████░░░░]  Domestic         │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  📝 ADDITIONAL CONTEXT                                          │
│                                                                  │
│  Partner B's "availability hours" (on-call for children        │
│  while Partner A worked): 45.0 hrs                              │
│                                                                  │
│  This means Partner B was responsible for child safety         │
│  during this time, even if not actively engaged in childcare.  │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  BALANCE ASSESSMENT                                             │
│  Total family work is being shared with Partner B              │
│  contributing approximately 15% more hours.                     │
│                                                                  │
│  [View Detailed Breakdown] [Compare to Last Week]              │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 3.3.3 Philosophy Safeguards

| Safeguard | Implementation |
|-----------|----------------|
| **No Real-Time Scoreboard** | Only weekly summaries, not live tracking |
| **Context Included** | Always show availability/on-call time |
| **No Notifications** | Never alert about imbalance automatically |
| **Equal Access** | Both partners see identical view |
| **Historical Trends** | Focus on patterns, not individual days |
| **No Comparison Language** | "Partner B contributed 72 hrs" not "Partner B did 15% more" |

#### 3.3.4 Trend Analysis

```
┌─────────────────────────────────────────────────────────────────┐
│  MONTHLY TREND VIEW                                             │
│  January 2026                                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  AVERAGE WEEKLY HOURS                                           │
│                                                                  │
│  Partner A:                                                     │
│  Professional  ████████████████████████ 44.2 hrs               │
│  Domestic      ████ 8.8 hrs                                    │
│                                                                  │
│  Partner B:                                                     │
│  Professional  ███ 5.1 hrs                                     │
│  Domestic      █████████████████████████ 34.6 hrs              │
│                                                                  │
│  TREND: Domestic load is 80%/20% split.                        │
│         This is consistent with past 3 months.                 │
│                                                                  │
│  [Discussion Prompt: Would you like to review department       │
│   assignments during your next weekly check-in?]               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Acceptance Criteria

- [ ] All contribution categories tracked accurately
- [ ] Weekly summary generated every Sunday
- [ ] Availability hours captured and displayed
- [ ] No real-time scoreboarding
- [ ] Both partners see identical data
- [ ] Trends viewable over time
- [ ] Discussion prompts optional and respectful

---

# Module 4: Relations Engine

*"The Heart" — Protect and strengthen the relationship*

---

## 4.1 Power Hour (Co-Op Mode)

### Overview
Gamified shared chore session that transforms the "second shift" into a collaborative, even fun, experience with music, timers, and parallel task assignment.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| PH-01 | Couple | Tackle chores together efficiently | Evening cleanup doesn't drag on |
| PH-02 | Partner | Make chores less lonely | I'm not the only one working |
| PH-03 | User | Have a clear end time | I know when I can relax |
| PH-04 | Partner | Feel like a team | We're working together, not parallel |
| PH-05 | User | Have some fun doing chores | It's not all drudgery |

### Detailed Requirements

#### 4.1.1 Power Hour Initiation

| Method | Flow |
|--------|------|
| **Mutual Start** | Either partner proposes → other accepts → begins |
| **Scheduled** | Pre-set time (e.g., "Power Hour daily at 6 PM") |
| **Suggested** | AI detects task backlog → suggests Power Hour |

```
┌─────────────────────────────────────────────────────────────────┐
│  ⚡ POWER HOUR                                                  │
│  Ready to knock out some tasks together?                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  AVAILABLE TASKS: 8 tasks, ~55 minutes total                    │
│                                                                  │
│  SESSION LENGTH                                                 │
│  [30 min] [45 min] [60 min ●] [Custom]                         │
│                                                                  │
│  MUSIC VIBE                                                     │
│  [Upbeat Pop ●] [Classic Rock] [Lo-Fi] [None]                  │
│                                                                  │
│  Partner A: [Ready ✓]                                           │
│  Partner B: [Waiting...]                                        │
│                                                                  │
│  [Cancel]                                                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.1.2 Parallel Task Assignment

| Task Type | Partner A | Partner B | Interdependence |
|-----------|-----------|-----------|-----------------|
| **Dishes** | Wash | Dry + put away | Sequential |
| **Cooking** | Main dish | Sides + table | Assembly |
| **Laundry** | Fold | Put away | Distribution |
| **Cleaning** | Vacuum | Declutter first | Prep + execute |
| **Bedtime** | Bath | Pajamas + books | Parallel paths |
| **Kitchen** | Counters | Dishes | Same space |

#### 4.1.3 Active Session Interface

```
┌─────────────────────────────────────────────────────────────────┐
│  ⚡ POWER HOUR IN PROGRESS                                      │
│  Time remaining: 42:17                                          │
│  ♫ "Don't Stop Me Now" - Queen                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  YOUR TASKS                        PARTNER'S TASKS              │
│  ───────────                       ───────────────              │
│  ☑️ Clear dining table            ☑️ Load dishwasher           │
│  🔄 Vacuum living room            ☑️ Wipe counters             │
│  ⬜ Take out trash                 🔄 Pack lunches              │
│  ⬜ Sort mail                      ⬜ Start laundry             │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  PROGRESS: ████████████░░░░░░░░ 55% complete                   │
│                                                                  │
│  TEAM STATS                                                     │
│  Tasks done: 4/8 | Est. time remaining: 25 min                 │
│                                                                  │
│  [Complete Current] [Add Task] [Pause] [End Early]             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.1.4 Gamification Elements

| Element | Implementation |
|---------|----------------|
| **Streak Counter** | "5 Power Hours this week!" |
| **Efficiency Score** | Tasks completed ÷ time taken |
| **Team Achievements** | "10 Power Hours together!" badges |
| **Music Unlocks** | New playlists after milestones |
| **Celebration** | Confetti animation on completion |

#### 4.1.5 Completion Experience

```
┌─────────────────────────────────────────────────────────────────┐
│  🎉 POWER HOUR COMPLETE!                                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ⏱️ Time: 52 minutes                                            │
│  ✅ Tasks: 8/8 completed                                        │
│  🏆 Efficiency: 108% (faster than estimated!)                   │
│                                                                  │
│  STREAK: 🔥 5 days in a row!                                    │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  You've unlocked: "Chill Evening" - all must-dos complete.     │
│                                                                  │
│  Tonight's suggestion:                                          │
│  🎬 New episode of "The Bear" just released                    │
│                                                                  │
│  [View Stats] [Start Another] [Enjoy Your Evening]             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.1.6 Music Integration

| Feature | Implementation |
|---------|----------------|
| **Built-in Playlists** | Curated "Power Hour" playlists by genre |
| **Spotify Connect** | Play from user's Spotify (requires premium) |
| **Apple Music** | Play from user's Apple Music |
| **Smart Speaker** | Trigger playback on Alexa/Google Home |
| **No Music** | Timer-only mode for quiet households |

### Acceptance Criteria

- [ ] Both partners must accept to start
- [ ] Tasks intelligently distributed for parallelism
- [ ] Real-time progress visible to both
- [ ] Music plays through configured device
- [ ] Timer clearly visible throughout
- [ ] Completion celebrated appropriately
- [ ] History and streaks tracked

---

## 4.2 Connection Prompts

### Overview
Thoughtful conversation starters delivered during low-cognitive-load moments to foster connection and prevent the relationship from becoming purely transactional.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| CP-01 | Partner | Have something to talk about besides logistics | We connect as people, not just co-managers |
| CP-02 | Couple | Be prompted to appreciate each other | We don't forget to express gratitude |
| CP-03 | User | Have prompts at good times, not annoying times | They feel helpful, not intrusive |
| CP-04 | Partner | Skip prompts when not in the mood | I'm in control |
| CP-05 | Couple | Revisit good conversations | We remember positive moments |

### Detailed Requirements

#### 4.2.1 Prompt Categories

| Category | Purpose | Example Prompts |
|----------|---------|-----------------|
| **Appreciation** | Express gratitude | "What's one thing your partner did this week that made your life easier?" |
| **Dreams** | Future-focused connection | "If you could take a trip anywhere together next year, where would it be?" |
| **Memory** | Shared history | "What's a favorite memory from your first home together?" |
| **Lightweight** | Fun, low-stakes | "What's the worst meal you've ever tried to cook together?" |
| **Check-In** | Emotional awareness | "On a scale of 1-10, how are you feeling about life this week?" |
| **Planning** | Collaborative dreaming | "What's one thing you'd love to improve about our home this year?" |

#### 4.2.2 Prompt Delivery Triggers

| Trigger | Context | Why It Works |
|---------|---------|--------------|
| **Power Hour Completion** | Just finished working together | Relaxed, cooperative mood |
| **Evening Wind-Down** | Tasks complete, evening free | Transition to connection time |
| **Driving Together** | In car, captive audience | Time to talk, no distractions |
| **Low-Brain Chores** | Folding laundry, dishes | Hands busy, minds free |
| **Morning Routine** | Both getting ready | Brief connection before day |
| **Weekend Morning** | Relaxed start | More time for deeper prompts |

#### 4.2.3 Delivery Methods

| Method | Use Case |
|--------|----------|
| **In-App Card** | Primary delivery, both see same prompt |
| **Smart Speaker** | Announce during chores: "Here's today's connection question..." |
| **Notification** | Simultaneous push to both phones |
| **Widget** | Daily prompt visible on home screen |

#### 4.2.4 Prompt Rotation

| Frequency | Category |
|-----------|----------|
| **Daily** | Lightweight or appreciation (quick, easy) |
| **Weekly** | Memory or dreams (deeper) |
| **Monthly** | Check-in (more substantial) |

#### 4.2.5 Response Capture (Optional)

```
┌─────────────────────────────────────────────────────────────────┐
│  💬 CONNECTION PROMPT                                           │
│  Tuesday Evening                                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  "What's one thing your partner did this week                   │
│   that you really appreciated?"                                 │
│                                                                  │
│  ────────────────────────────────────────────────────────────   │
│                                                                  │
│  [Answer Together] [Save for Later] [Skip]                      │
│                                                                  │
│  Want to save your thoughts?                                    │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Type your answer... (only you can see this)            │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

- Responses private by default
- Can share with partner if desired
- Creates "Memory Book" of shared answers over time

### Acceptance Criteria

- [ ] Prompts delivered at appropriate times
- [ ] Categories rotate appropriately
- [ ] Both partners receive same prompt simultaneously
- [ ] Easy skip/snooze option
- [ ] Smart speaker integration functional
- [ ] Response capture optional, private by default
- [ ] Prompt history viewable

---

## 4.3 No-Nag AI

### Overview
All task reminders come from HOO in professional, neutral language—never from one partner to another—eliminating the "nagging" dynamic.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| NN-01 | Partner | Not have to remind my partner about tasks | I'm not the "nag" |
| NN-02 | User | Receive reminders that don't feel like nagging | I'm not resentful |
| NN-03 | Home Manager | Know tasks will be followed up on | I don't have to track everything mentally |
| NN-04 | User | Have escalation that's fair | Overdue items are addressed without drama |
| NN-05 | Partner | Trust the system handles accountability | I can let go of the mental tracking |

### Detailed Requirements

#### 4.3.1 Notification Language

| Avoid | Use Instead |
|-------|-------------|
| "You forgot to..." | "Pending action:" |
| "This is overdue" | "Timeline update:" |
| "Your partner is waiting..." | "Dependency note:" |
| "You need to..." | "Recommended action:" |
| "Please do..." | "For your review:" |
| "Reminder!" | "Task status:" |
| "URGENT" | "Priority flag:" |

#### 4.3.2 Escalation Timeline

| Time Status | Notification to DRI |
|-------------|---------------------|
| **Due Today** | "Task status: [Title] is scheduled for today." |
| **Due in 1 Hour** | "Priority flag: [Title] due in 1 hour." |
| **Just Overdue** | "Timeline update: [Title] is now past due." |
| **24 Hours Overdue** | "Pending action: [Title] overdue 24 hours. Context: [impact]" |
| **48 Hours Overdue** | "For your review: [Title] pending 48 hours. Would you like to reschedule or reassign?" |
| **72 Hours Overdue** | Offer reassignment: "This task has been pending 72 hours. Reassign to [Partner]?" |
| **1 Week Overdue** | Appears in both partners' briefing: "Operational note: [Title] pending 7 days." |

#### 4.3.3 Context Inclusion

Reminders include relevant context, not just the task:

```
┌─────────────────────────────────────────────────────────────────┐
│  📋 TASK STATUS                                                 │
│  For: Partner A                                                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  "Schedule plumber" has been pending for 72 hours.              │
│                                                                  │
│  CONTEXT:                                                       │
│  • Original issue: Sink leak in master bathroom                │
│  • Current status: Leak ongoing, bucket in place               │
│  • Potential impact: Water damage if not addressed             │
│                                                                  │
│  RECOMMENDED ACTIONS:                                           │
│  • Call ABC Plumbing: (555) 123-4567 (used before)             │
│  • Or: Reassign to Partner B if unavailable                    │
│                                                                  │
│  [Mark Complete] [Reschedule] [Reassign] [Snooze 24h]          │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.3.4 Partner Visibility

| What Partner Sees | What Partner Doesn't See |
|-------------------|--------------------------|
| Task exists and is pending | Individual reminder notifications sent |
| Task is overdue (in shared view) | Escalation level/frequency |
| Option to "volunteer" to help | That reminders are being sent |

#### 4.3.5 Reassignment Flow

When task is significantly overdue:

```
To DRI:
"[Title] has been pending for 72 hours. Would you like to:
 [Complete Now] [Reschedule] [Reassign to Partner]"

If "Reassign to Partner" selected:

To Partner:
"[Partner name] has requested help with: [Title]
 Originally assigned to them, now offered to you.
 [Accept] [Decline]"
```

- No guilt language
- No "they couldn't do it"
- Just neutral handoff

### Acceptance Criteria

- [ ] All reminders use neutral, professional language
- [ ] Escalation follows defined timeline
- [ ] Context included in overdue reminders
- [ ] Reassignment offered at appropriate time
- [ ] Partner never sends reminders directly
- [ ] Task visibility appropriate for each role

---

## 4.4 Wind-Down Protocol

### Overview
When daily tasks are complete, HOO celebrates completion, hides task lists, and transitions the interface to support relaxation and connection.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| WD-01 | User | Know when I can truly relax | I'm not always wondering if there's more to do |
| WD-02 | Home Manager | Have a clear "end of shift" | I can mentally clock out |
| WD-03 | Partner | Not see tasks during relaxation time | I'm not tempted to do more |
| WD-04 | Couple | Be prompted toward connection | We spend time together, not just on tasks |
| WD-05 | User | Capture late thoughts without seeing full list | I can still do a brain dump |

### Detailed Requirements

#### 4.4.1 Trigger Conditions

| Trigger | Condition |
|---------|-----------|
| **Task Completion** | All "Must-Do" tasks for day marked complete |
| **Time-Based** | Household-defined evening hour (e.g., 8 PM) |
| **Manual** | Either partner triggers "Wind Down" |
| **Automatic** | Both conditions above met |

#### 4.4.2 Wind-Down Experience

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                  │
│                          ∿∿∿∿∿                                  │
│                    OPERATIONS COMPLETE                          │
│                                                                  │
│             ✓ All tabs closed for today                         │
│                                                                  │
│                                                                  │
│                  Time reclaimed: 2.5 hours                      │
│                  Tasks completed: 12                            │
│                                                                  │
│                                                                  │
│              "You've earned your evening."                      │
│                                                                  │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│                   TONIGHT'S SUGGESTIONS                         │
│                                                                  │
│   🎬 Continue watching "The Bear" (S2E4)                        │
│   🚶 30-minute evening walk (weather: 65°F, clear)             │
│   💬 Connection prompt: "Share a highlight from your day"       │
│   📖 Read together (you're both mid-book)                       │
│                                                                  │
│                                                                  │
│  ─────────────────────────────────────────────────────────────  │
│                                                                  │
│              [Brain Dump] (captures only, no display)           │
│                                                                  │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.4.3 UI Transformation

| Element | Day Mode | Wind-Down Mode |
|---------|----------|----------------|
| **Color Scheme** | Clean whites/blues | Soft warm tones (amber, purple) |
| **Task Lists** | Visible | Hidden (accessible via toggle) |
| **Notifications** | Normal | Held until morning (except emergencies) |
| **Primary Content** | Tasks, calendar | Connection prompts, relaxation suggestions |
| **Brain Dump** | Full capture + categorization | Capture only, no display of queue |

#### 4.4.4 Notification Holding

| Notification Type | Behavior During Wind-Down |
|-------------------|---------------------------|
| **New tasks (from partner)** | Queued for morning |
| **Ingested items** | Processed, confirmed in morning briefing |
| **Calendar reminders** | Only tomorrow's early events shown |
| **System alerts** | Only urgent (failed payments, etc.) |
| **Connection prompts** | Allowed |

#### 4.4.5 Morning Reset

| Time | Action |
|------|--------|
| **User-defined start time** | (e.g., 7 AM) |
| **UI Transition** | Return to standard colors and layout |
| **Tasks Visible** | Daily task queue reappears |
| **Daily Briefing** | Available with overnight ingestions summarized |
| **Held Notifications** | Delivered in batched summary |

### Acceptance Criteria

- [ ] Wind-down triggers at correct conditions
- [ ] UI visibly transforms (colors, content)
- [ ] Task lists hidden but accessible
- [ ] Suggestions relevant and personalized
- [ ] Brain dump still functional
- [ ] Notifications appropriately held
- [ ] Morning reset at correct time

---

## 4.5 Efficiency Dividends

### Overview
Rewards for efficient household management—turning saved money and time into tangible benefits that reinforce positive behavior.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| ED-01 | Family | Be rewarded for staying under budget | Saving feels good, not just restrictive |
| ED-02 | Couple | Celebrate efficient days | There's positive reinforcement |
| ED-03 | User | See savings accumulate toward goals | Efficiency has a purpose |
| ED-04 | Partner | Share in the rewards | It's a team win |
| ED-05 | User | Control how dividends are used | Rewards match our values |

### Detailed Requirements

#### 4.5.1 Dividend Types

| Trigger | Dividend |
|---------|----------|
| **Budget Savings** | "Groceries were $45 under budget this week" |
| **Time Efficiency** | "All tasks done by 6 PM—2 bonus hours!" |
| **Equity Balance** | "Contribution balanced within 10% this week" |
| **Streak Achievement** | "7-day Power Hour streak!" |
| **Milestone** | "100 tasks completed this month!" |

#### 4.5.2 Budget Dividend Allocation

```
┌─────────────────────────────────────────────────────────────────┐
│  💰 EFFICIENCY DIVIDEND                                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  You saved $45 on groceries this week!                          │
│                                                                  │
│  HOW WOULD YOU LIKE TO ALLOCATE?                                │
│                                                                  │
│  ┌────────────────────────────────────────────────────┐        │
│  │ 🎉 Treat Fund                        [$20 ▼]      │        │
│  │    Balance: $85 → $105                            │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                  │
│  ┌────────────────────────────────────────────────────┐        │
│  │ ✈️ Vacation Fund                     [$25 ▼]      │        │
│  │    Balance: $450 → $475 (15% to goal)            │        │
│  └────────────────────────────────────────────────────┘        │
│                                                                  │
│  [Save Allocation] [Use Different Split] [Skip]                 │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.5.3 Time Dividend Recognition

```
┌─────────────────────────────────────────────────────────────────┐
│  ⏰ TIME DIVIDEND                                               │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  All must-do tasks completed by 6:15 PM!                        │
│                                                                  │
│  You've unlocked 2.75 BONUS HOURS tonight.                      │
│                                                                  │
│  SUGGESTIONS FOR YOUR EVENING:                                  │
│                                                                  │
│  🎬 "Severance" new season just dropped                         │
│  🍝 Try that pasta recipe you saved                             │
│  🎮 Game together (you played 3 days ago)                       │
│  📞 Call the parents (it's been 2 weeks)                        │
│                                                                  │
│  [Enjoy!]                                                       │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.5.4 Savings Goals Integration

| Feature | Implementation |
|---------|----------------|
| **Create Goals** | "Vacation - $3,000 target" |
| **Link to Dividends** | Auto-allocate % of savings dividends |
| **Progress Tracking** | Visual progress bar, estimated completion |
| **Celebration** | Special recognition when goal reached |

### Acceptance Criteria

- [ ] Dividends calculated accurately
- [ ] Budget savings detected from bank sync
- [ ] Time savings calculated from task completion
- [ ] Allocation options presented
- [ ] Goals trackable with progress
- [ ] Celebrations feel rewarding, not cheesy

---

## 4.6 Maintenance Breaks

### Overview
Enforced rest periods for the Home COO, recognizing that domestic work deserves breaks just like professional work.

### User Stories

| ID | As a... | I want to... | So that... |
|----|---------|--------------|------------|
| MB-01 | Home Manager | Be reminded to take breaks | I don't burn out |
| MB-02 | Working Partner | Know when my partner is on break | I respect their downtime |
| MB-03 | User | Have breaks feel legitimate | I don't feel guilty resting |
| MB-04 | Home Manager | Control when breaks happen | They fit my rhythm |
| MB-05 | User | Have emergencies break through | Real urgencies aren't missed |

### Detailed Requirements

#### 4.6.1 Break Triggers

| Trigger | Condition |
|---------|-----------|
| **Activity Duration** | 4+ hours of continuous domestic activity |
| **Task Intensity** | High-intensity tasks completed in sequence |
| **Time of Day** | Scheduled break times (user-defined) |
| **Manual** | User requests break |

#### 4.6.2 Break Activation

```
┌─────────────────────────────────────────────────────────────────┐
│  ☕ MAINTENANCE BREAK                                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  You've been active for 4 hours.                                │
│  HOO is activating a 30-minute maintenance break.               │
│                                                                  │
│  During this time:                                              │
│  • No new tasks will be surfaced                               │
│  • Non-urgent notifications are held                           │
│  • Your partner has been notified                              │
│                                                                  │
│  BREAK STATUS: ☕ Coffee Break                                  │
│                                                                  │
│  Time remaining: 28:45                                          │
│                                                                  │
│  [End Break Early] [Extend 15 min]                             │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 4.6.3 Partner Notification

To partner during break:

```
"[Partner name] is on a maintenance break until 2:30 PM.
 They've been managing household operations for 4 hours.
 Non-urgent requests will be held until break ends."
```

#### 4.6.4 Break Protection

| Item | During Break |
|------|--------------|
| **New tasks from partner** | Queued, delivered after break |
| **System suggestions** | Held |
| **Ingestion confirmations** | Silent processing, shown later |
| **True emergencies** | Break through (child safety, etc.) |
| **Calendar reminders** | Only imminent events (15 min) |

#### 4.6.5 Emergency Override Definition

| Override | Example |
|----------|---------|
| **Child safety** | School calling, urgent pickup |
| **Medical** | Appointment reminder in 15 min |
| **Financial** | Payment failing, fraud alert |
| **Home safety** | Security alert |

### Acceptance Criteria

- [ ] Breaks triggered at appropriate times
- [ ] Duration configurable
- [ ] Partner notified appropriately
- [ ] Notifications properly held
- [ ] Emergencies break through
- [ ] Break feels like genuine rest

---

# Module 5: Core Platform Features

---

## 5.1 Family Setup & Profiles

### Overview
Onboarding flow and ongoing management of family members, relationships, and household configuration.

### Requirements

#### 5.1.1 Family Members

| Member Type | Capabilities |
|-------------|--------------|
| **Adult Partner** | Full access, DRI eligible, all features |
| **Extended Family** | View-only or limited task assignment |
| **Child Profile** | Schedule tracking, no app access |
| **Caregiver** | Task assignment for their domain, limited view |

#### 5.1.2 Onboarding Flow

| Step | Content |
|------|---------|
| 1 | Create account, set family name |
| 2 | Invite partner (email/SMS) |
| 3 | Add children/dependents (name, age, school) |
| 4 | Set home address, work locations |
| 5 | Connect calendars |
| 6 | Configure department DRIs |
| 7 | Set notification preferences |
| 8 | Optional: Bank sync, voice assistants |

---

## 5.2 Notification System

### Overview
Intelligent notification management that respects context, reduces fatigue, and delivers information at the right time.

### Requirements

#### 5.2.1 Notification Channels

| Channel | Use Case |
|---------|----------|
| **Push (Mobile)** | Primary task reminders, alerts |
| **In-App** | Non-urgent updates, confirmations |
| **Email** | Weekly summaries, digests |
| **Voice** | Briefings, geofenced prompts |
| **Smart Speaker** | Connection prompts, announcements |

#### 5.2.2 Smart Batching

| Scenario | Behavior |
|----------|----------|
| Multiple items ingested | Single summary notification |
| Multiple tasks due today | Morning digest, not individual |
| Partner completing tasks | Batch end-of-session summary |

#### 5.2.3 Quiet Hours

| Setting | Default |
|---------|---------|
| **Night Quiet** | 10 PM - 7 AM |
| **Focus Mode Integration** | Respect iOS/Android focus modes |
| **Meeting Detection** | Hold notifications during calendar events |

---

## 5.3 State of the Union Report

### Overview
Weekly summary of household achievements, metrics, and upcoming items delivered every Sunday evening.

### Requirements

#### 5.3.1 Report Contents

```
┌─────────────────────────────────────────────────────────────────┐
│  📊 STATE OF THE UNION                                          │
│  Week of January 13-19, 2026                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  🎯 ACCOMPLISHMENTS                                             │
│  • 47 tasks completed                                          │
│  • All bills paid on time                                      │
│  • 5 Power Hours completed together                            │
│  • Dentist appointments scheduled for kids                     │
│                                                                  │
│  💰 FINANCIAL SNAPSHOT                                          │
│  • Groceries: $320 (under budget by $30)                       │
│  • Dining out: $85 (over budget by $15)                        │
│  • Subscriptions: $125/month (no changes)                      │
│                                                                  │
│  ⚖️ CONTRIBUTION BALANCE                                        │
│  Partner A: 62 hrs | Partner B: 70 hrs                         │
│  Balance: Within target range ✓                                │
│                                                                  │
│  🔮 UPCOMING WEEK                                               │
│  • Monday: Emma's piano recital                                │
│  • Wednesday: HVAC maintenance visit                           │
│  • Friday: Permission slip deadline                            │
│  • 3 potential scheduling conflicts flagged                    │
│                                                                  │
│  💕 RELATIONSHIP DIVIDEND                                       │
│  • Together time this week: 12.5 hours                         │
│  • Connection prompts answered: 5                              │
│                                                                  │
│  [View Full Report] [Share] [Print]                            │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

#### 5.3.2 Delivery

| Format | Timing |
|--------|--------|
| **In-App** | Sunday 6 PM (configurable) |
| **Email** | PDF attachment |
| **Print** | Formatted for fridge posting |

---

## 5.4 Search & History

### Overview
Find past tasks, events, expenses, and communications across all HOO data.

### Requirements

#### 5.4.1 Searchable Content

| Content Type | Searchable Fields |
|--------------|-------------------|
| **Tasks** | Title, description, notes, DRI |
| **Events** | Title, location, attendees |
| **Expenses** | Merchant, amount, category, notes |
| **Documents** | OCR text, file names |
| **Communications** | Forwarded email content |

#### 5.4.2 Filters

| Filter | Options |
|--------|---------|
| **Date Range** | Last week, month, year, custom |
| **Department** | Logistics, Sustenance, Facilities, Finance |
| **Status** | Completed, pending, overdue |
| **DRI** | Partner A, Partner B, Shared |
| **Source** | Manual, email, voice, scan |

---

# Module 6: Settings & Configuration

---

## 6.1 Notification Preferences

| Setting | Options |
|---------|---------|
| **Daily Briefing** | Time, format (text/audio), content level |
| **Shift-Change Briefing** | Trigger type, format, content |
| **Task Reminders** | Frequency, advance notice, escalation |
| **Geofencing** | Enabled locations, radius, frequency cap |
| **Quiet Hours** | Start/end times, override rules |
| **Wind-Down** | Trigger time, auto vs. manual |

---

## 6.2 Integration Settings

| Integration | Configuration |
|-------------|---------------|
| **Calendar** | Connected accounts, sync frequency |
| **Bank Sync** | Connected accounts, categories, privacy |
| **Voice Assistants** | Siri, Alexa, Google setup |
| **Smart Speakers** | Devices for announcements |
| **Email Forwarding** | Family email address, processing rules |

---

## 6.3 Privacy & Data

| Setting | Options |
|---------|---------|
| **Data Retention** | How long to keep completed tasks, emails |
| **Export** | Download all data in standard format |
| **Delete** | Delete account and all data |
| **Sharing** | What extended family can see |
| **Analytics** | Opt-out of anonymous usage data |

---

# Feature Priority Matrix

## Phase 1: MVP (Months 1-3)

| Feature | Priority | Rationale |
|---------|----------|-----------|
| Forwarding Hub | P0 | Core value prop: no manual entry |
| Shared Pulse Calendar | P0 | Unified visibility essential |
| Basic Task Management | P0 | Foundation for all operations |
| DRI Assignment | P0 | Core equity feature |
| Shift-Change Briefing | P0 | Key differentiator |
| Family Setup | P0 | Required for operation |

## Phase 2: Engagement (Months 4-6)

| Feature | Priority | Rationale |
|---------|----------|-----------|
| Power Hour | P1 | High engagement, relationship value |
| Departmental Portfolios | P1 | Professional organization |
| Accountability Heatmap | P1 | Visibility of invisible labor |
| Voice Brain Dump | P1 | Major convenience feature |
| Capacity Heatmap | P1 | Load balancing intelligence |
| Connection Prompts | P1 | Relationship protection |

## Phase 3: Intelligence (Months 7-12)

| Feature | Priority | Rationale |
|---------|----------|-----------|
| Passive Bank Sync | P2 | Reduces manual financial tracking |
| Predictive Inventory | P2 | Advanced AI value |
| Geofenced Delegations | P2 | Context-aware convenience |
| Smart Scan (OCR) | P2 | Paper-to-digital bridge |
| Efficiency Dividends | P2 | Positive reinforcement |
| Wind-Down Protocol | P2 | Relationship protection |

## Future Phases

| Feature | Priority | Rationale |
|---------|----------|-----------|
| Maintenance Breaks | P3 | Burnout prevention |
| State of the Union | P3 | Reflection and planning |
| Extended Family Access | P3 | Network expansion |
| Smart Home Integration | P3 | Automation potential |

---

*Document Version: 1.0*
*Last Updated: January 2026*
*Total Features Specified: 25+*
