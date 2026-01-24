# HOO Wireframes
## Screen-by-Screen UI Specifications

---

## Design System Reference

### Spacing Scale
- `xs`: 4px
- `sm`: 8px
- `md`: 16px
- `lg`: 24px
- `xl`: 32px
- `2xl`: 48px

### Typography (Using Palette 1 - Calm Operations)
- Display: 48px / SemiBold
- H1: 32px / SemiBold
- H2: 24px / SemiBold
- H3: 20px / Medium
- Body: 16px / Regular
- Caption: 12px / Regular
- Mono: JetBrains Mono 14px

### Colors (Palette 1 - Calm Operations)
- Primary (Ollie): #2D9CDB
- Secondary (Opal): #F2994A
- Background: #FAFAFA
- Surface: #F0F4F8
- Text Primary: #2D3748
- Text Secondary: #4A5568
- Text Muted: #718096
- Success: #68D391
- Wind-Down: #B794F6

---

## 1. Splash & Onboarding

### 1.1 Splash Screen

```
+----------------------------------------+
|                                        |
|                                        |
|                                        |
|                                        |
|              [Ollie Icon]              |
|                 HOO.                   |
|                                        |
|           Home Operations              |
|              Officers                  |
|                                        |
|                                        |
|             [Loading...]               |
|                                        |
|                                        |
+----------------------------------------+
```

**Specs:**
- Ollie icon: 80px, centered
- Logo: Display size, primary color
- Tagline: Body size, text-muted
- Loading: subtle animation

---

### 1.2 Welcome Screen

```
+----------------------------------------+
|                                        |
|     [Ollie]          [Opal]            |
|       ><               ><              |
|                                        |
|          Give your home                |
|             a COO.                     |
|                                        |
|   Stop carrying the mental load alone. |
|   HOO helps partners run their home    |
|   like the operation it is.            |
|                                        |
|                                        |
|     +----------------------------+     |
|     |       Get Started          |     |
|     +----------------------------+     |
|                                        |
|          Already have an account?      |
|              [Sign In]                 |
|                                        |
+----------------------------------------+
```

**Specs:**
- Mascots: 64px each, side by side
- Headline: H1, centered
- Subtext: Body, text-secondary, max-width 280px
- CTA Button: Full-width (with padding), primary color
- Sign In: Text link, text-muted

---

### 1.3 Partner Setup

```
+----------------------------------------+
|  [<]                                   |
|                                        |
|           Who runs your home?          |
|                                        |
|   +--------------------------------+   |
|   |  [Single person icon]          |   |
|   |  Just Me                       |   |
|   |  I'm running the home solo     |   |
|   +--------------------------------+   |
|                                        |
|   +--------------------------------+   |
|   |  [Two people icon]       [*]   |   |
|   |  With a Partner                |   |
|   |  We share home operations      |   |
|   +--------------------------------+   |
|                                        |
|   +--------------------------------+   |
|   |  [Family icon]                 |   |
|   |  Multi-Person Household        |   |
|   |  More than two adults          |   |
|   +--------------------------------+   |
|                                        |
|     +----------------------------+     |
|     |         Continue           |     |
|     +----------------------------+     |
|                                        |
+----------------------------------------+
```

**Specs:**
- Options: Card-style, 72px height
- Selected state: Primary border, light primary bg
- Icons: 24px, left-aligned
- Recommended badge: Small pill, secondary color

---

## 2. Main Dashboard

### 2.1 Home Dashboard (Default State)

```
+----------------------------------------+
|  HOO.                    [O] [Profile] |
|----------------------------------------|
|                                        |
|  Good morning, Sarah                   |
|  Wednesday, October 16                 |
|                                        |
|  +----------------------------------+  |
|  | HOME STATUS                      |  |
|  |                                  |  |
|  |  [======----]  Calm              |  |
|  |                                  |  |
|  |  You: 4 tasks  |  Mike: 3 tasks  |  |
|  +----------------------------------+  |
|                                        |
|  TODAY'S PRIORITIES                    |
|                                        |
|  +----------------------------------+  |
|  | [!] Sign permission slip    [>] |  |
|  |     Due today                    |  |
|  +----------------------------------+  |
|  +----------------------------------+  |
|  | [ ] Grocery run             [>] |  |
|  |     Whole Foods nearby at 5pm    |  |
|  +----------------------------------+  |
|  +----------------------------------+  |
|  | [ ] Call pediatrician       [>] |  |
|  |     Schedule flu shots           |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  |     [mic] Start Power Hour       |  |
|  +----------------------------------+  |
|                                        |
|----------------------------------------|
| [Home]  [Tasks]  [+]  [Cal]  [More]   |
+----------------------------------------+
```

**Specs:**
- Header: Logo left, notification bell + avatar right
- Greeting: H2, with date as caption below
- Status Card: Surface bg, rounded-lg, subtle shadow
- Status bar: 8px height, gradient fill
- Priority cards: White bg, left border color-coded
- Urgent indicator: Red dot or exclamation
- Power Hour CTA: Primary color, includes mic icon
- Bottom nav: 5 items, 56px height

---

### 2.2 Dashboard - Elevated State

```
+----------------------------------------+
|  HOO.                    [!] [Profile] |
|----------------------------------------|
|                                        |
|  Good afternoon, Sarah                 |
|  Wednesday, October 16                 |
|                                        |
|  +----------------------------------+  |
|  | HOME STATUS                      |  |
|  |                                  |  |
|  |  [==========]  Elevated          |  |
|  |      (orange indicator)          |  |
|  |                                  |  |
|  |  You: 8 tasks  |  Mike: 2 tasks  |  |
|  |      ^^^^^                       |  |
|  |  Load imbalance detected         |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  |  [Opal avatar]                   |  |
|  |  "You've got a lot today.        |  |
|  |   Want me to suggest some        |  |
|  |   tasks for Mike?"               |  |
|  |                                  |  |
|  |  [Yes, help me]  [I've got it]   |  |
|  +----------------------------------+  |
|                                        |
```

**Specs:**
- Elevated status: Orange fill, warning state
- Imbalance indicator: Caption text, orange color
- Opal intervention: Card with avatar, conversational text
- Action buttons: Outline style, not aggressive

---

## 3. Task Views

### 3.1 Operations Board (Kanban-style)

```
+----------------------------------------+
|  [<] Operations Board          [Filter]|
|----------------------------------------|
|  [Today] [This Week] [All] [Recurring] |
|----------------------------------------|
|                                        |
|  TO DO              IN PROGRESS        |
|  +-------------+    +-------------+    |
|  | Grocery run |    | Call plumber|    |
|  | [Opal] Today|    | [You] Now   |    |
|  +-------------+    +-------------+    |
|  +-------------+    +-------------+    |
|  | Sign form   |    | Schedule    |    |
|  | [You] Today |    | service     |    |
|  +-------------+    | [Ollie] 2pm |    |
|  +-------------+    +-------------+    |
|  | RSVP party  |                       |
|  | [Either]Fri |    DONE TODAY         |
|  +-------------+    +-------------+    |
|                     | Dentist appt|    |
|                     | [You] 3pm   |    |
|                     | [checkmark] |    |
|                     +-------------+    |
|                                        |
|----------------------------------------|
| [Home]  [Tasks]  [+]  [Cal]  [More]   |
+----------------------------------------+
```

**Specs:**
- Tabs: Pill-style, scrollable horizontally
- Columns: Scrollable, max 3 visible
- Task cards: Compact, 64px height
- Assignee avatar: 20px, bottom-left
- Drag handles: Subtle, appear on long-press

---

### 3.2 Task Detail View

```
+----------------------------------------+
|  [<]                      [...]  [Edit]|
|----------------------------------------|
|                                        |
|  Call plumber                          |
|  ==================                    |
|                                        |
|  +----------------------------------+  |
|  | Status      | In Progress       |  |
|  | Assigned to | You               |  |
|  | Due         | Today by 5pm      |  |
|  | Category    | Home Maintenance  |  |
|  +----------------------------------+  |
|                                        |
|  CONTEXT                               |
|  +----------------------------------+  |
|  | Kitchen sink leak getting worse.|  |
|  | Noticed dripping yesterday.     |  |
|  | Budget: ~$200                   |  |
|  |                                  |  |
|  | Plumber info:                   |  |
|  | ABC Plumbing: (555) 123-4567    |  |
|  | [Tap to call]                   |  |
|  +----------------------------------+  |
|                                        |
|  ACTIVITY                              |
|  +----------------------------------+  |
|  | Oct 15, 9am - Created by Sarah  |  |
|  | Oct 15, 9am - Assigned to Mike  |  |
|  | Oct 15, 2pm - Mike: "On it"     |  |
|  +----------------------------------+  |
|                                        |
|     +----------------------------+     |
|     |      Mark Complete         |     |
|     +----------------------------+     |
|                                        |
+----------------------------------------+
```

**Specs:**
- Title: H1, with completion toggle
- Metadata table: Key-value pairs, surface bg
- Context section: Body text, editable
- Phone numbers: Tappable, primary color
- Activity log: Timeline style, caption size
- Complete button: Full-width, success color when ready

---

## 4. Capture Interfaces

### 4.1 Quick Add Modal

```
+----------------------------------------+
|                                        |
|                              [X Close] |
|                                        |
|  What's on your mind?                  |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  |  [Blinking cursor]               |  |
|  |                                  |  |
|  +----------------------------------+  |
|                                        |
|  +--------+  +--------+  +--------+   |
|  |  [mic] |  | [cam]  |  | [mail] |   |
|  |  Voice |  |  Scan  |  | Email  |   |
|  +--------+  +--------+  +--------+   |
|                                        |
|  Recent contexts:                      |
|  [Groceries] [Kids] [Home] [Work] [+]  |
|                                        |
|                                        |
|     +----------------------------+     |
|     |          Add Task          |     |
|     +----------------------------+     |
|                                        |
+----------------------------------------+
```

**Specs:**
- Modal: Slides up from bottom, 70% height
- Input field: Large, auto-focus, 56px height
- Action buttons: Icon + label, 64px squares
- Context chips: Horizontal scroll, pill style
- Submit button: Only active when text entered

---

### 4.2 Voice Capture Mode

```
+----------------------------------------+
|                                        |
|                              [X Close] |
|                                        |
|                                        |
|                                        |
|              [Ollie Icon]              |
|                 ><                     |
|           (Animated waves)             |
|                                        |
|          "I'm listening..."            |
|                                        |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  | "Remind me to pick up Emma's    |  |
|  |  prescription tomorrow..."       |  |
|  |                                  |  |
|  +----------------------------------+  |
|           (Live transcription)         |
|                                        |
|                                        |
|              [Stop]                    |
|                                        |
+----------------------------------------+
```

**Specs:**
- Ollie: 96px, with pulsing animation
- Sound waves: Animated rings around Ollie
- Status text: Caption, text-muted
- Transcription area: Surface bg, live updating
- Stop button: Circular, 64px, secondary color

---

### 4.3 Voice Capture - Confirmation

```
+----------------------------------------+
|                                        |
|                              [X Close] |
|                                        |
|              [Ollie Icon]              |
|                :)                      |
|                                        |
|            "Got it!"                   |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  |  Pick up prescription           |  |
|  |  -------------------------      |  |
|  |                                  |  |
|  |  For: Emma                       |  |
|  |  When: Tomorrow                  |  |
|  |  Where: [Add pharmacy?]          |  |
|  |                                  |  |
|  |  Assign to: [You v]              |  |
|  |                                  |  |
|  +----------------------------------+  |
|                                        |
|  +-------------+  +----------------+   |
|  |    Edit     |  |    Confirm     |   |
|  +-------------+  +----------------+   |
|                                        |
|        [+ Add another]                 |
|                                        |
+----------------------------------------+
```

**Specs:**
- Ollie: Happy expression, smaller (64px)
- Parsed card: Editable fields, smart defaults
- Dropdowns: For assignee, category
- Dual buttons: Edit (outline), Confirm (primary)
- Add another: Text link below

---

## 5. Briefings

### 5.1 Morning Briefing

```
+----------------------------------------+
|                              [Dismiss] |
|----------------------------------------|
|                                        |
|  Good morning, Sarah                   |
|  Wednesday, October 16                 |
|                                        |
|  [Ollie] "Here's your day at a glance" |
|                                        |
|  +----------------------------------+  |
|  | TODAY'S PRIORITIES               |  |
|  |                                  |  |
|  | 1. [!] Permission slip (Due EOD) |  |
|  | 2. Emma dentist @ 3:30pm         |  |
|  | 3. Grocery run (near WF @ 5pm)   |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  | PARTNER UPDATE                   |  |
|  |                                  |  |
|  | [Mike avatar]                    |  |
|  | Mike has 3 tasks today           |  |
|  | Working late (leaves 7pm)        |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  | HEADS UP                         |  |
|  |                                  |  |
|  | - Emma's birthday in 4 days     |  |
|  | - Car service due next week     |  |
|  +----------------------------------+  |
|                                        |
|     +----------------------------+     |
|     |       Start Your Day       |     |
|     +----------------------------+     |
|                                        |
+----------------------------------------+
```

**Specs:**
- Full-screen takeover (optional to dismiss)
- Sections: Card-based, clear hierarchy
- Priority list: Numbered, with urgency indicators
- Partner section: Avatar, quick status
- Heads up: Amber/warning styling for upcoming items
- CTA: Primary button, dismisses and goes to dashboard

---

### 5.2 Evening Handoff

```
+----------------------------------------+
|                              [Dismiss] |
|----------------------------------------|
|                                        |
|  Evening Handoff                       |
|  6:32 PM                               |
|                                        |
|  +----------------------------------+  |
|  | YOUR PARTNER'S DAY               |  |
|  |                                  |  |
|  | Sarah handled:                   |  |
|  | [check] Dentist appointment      |  |
|  | [check] Grocery shopping         |  |
|  | [check] 2 phone calls            |  |
|  |                                  |  |
|  | Active since: 6:30 AM            |  |
|  | Energy level: [====------] 20%   |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  | NEEDS YOUR ATTENTION             |  |
|  |                                  |  |
|  | [ ] Kids dinner (in progress)   |  |
|  | [ ] Permission slip (sign)      |  |
|  | [ ] Dishwasher unload           |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  | [Opal] SUGGESTION                |  |
|  |                                  |  |
|  | "Sarah's had a long day.         |  |
|  |  Consider taking the lead on     |  |
|  |  bedtime routine tonight."       |  |
|  +----------------------------------+  |
|                                        |
|     +----------------------------+     |
|     |       Got It               |     |
|     +----------------------------+     |
|                                        |
+----------------------------------------+
```

**Specs:**
- Energy bar: Gradient from green to red
- Suggestion from Opal: Warm, not demanding
- Action items: Tappable, expand to full task

---

## 6. Power Hour

### 6.1 Power Hour - Active

```
+----------------------------------------+
|  [X End]              28:42 remaining  |
|----------------------------------------|
|                                        |
|  POWER HOUR                            |
|  [========================----] 70%    |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  |  CURRENT TASK                    |  |
|  |                                  |  |
|  |  Call Pediatrician              |  |
|  |  ----------------------         |  |
|  |                                  |  |
|  |  Schedule flu shots for kids    |  |
|  |                                  |  |
|  |  Phone: (555) 987-6543          |  |
|  |  [       Tap to Call       ]    |  |
|  |                                  |  |
|  |  Notes:                         |  |
|  |  "Both kids, ask about combo    |  |
|  |   appointment"                   |  |
|  |                                  |  |
|  +----------------------------------+  |
|                                        |
|  +----------+  +---------+  +-------+  |
|  |   Done   |  |  Skip   |  | Pause |  |
|  +----------+  +---------+  +-------+  |
|                                        |
|  UP NEXT                               |
|  +----------------------------------+  |
|  | RSVP to Jake's birthday party   |  |
|  +----------------------------------+  |
|  | Order new shoes for Emma        |  |
|  +----------------------------------+  |
|                                        |
+----------------------------------------+
```

**Specs:**
- Timer: Prominent, countdown style
- Progress bar: Shows session completion
- Current task: Large card, all context visible
- Phone button: Primary color, full-width in card
- Action buttons: Equal width, clear hierarchy
- Queue preview: Compact cards, 2-3 visible

---

### 6.2 Power Hour - Complete

```
+----------------------------------------+
|                                        |
|                                        |
|              [Celebration]             |
|                 icon                   |
|                                        |
|          Power Hour Complete!          |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  |  You crushed it.                 |  |
|  |                                  |  |
|  |  Tasks completed: 5              |  |
|  |  Time focused: 32 minutes        |  |
|  |  Calls made: 2                   |  |
|  |                                  |  |
|  |  Mental load reduced: ~15%       |  |
|  |                                  |  |
|  +----------------------------------+  |
|                                        |
|  +----------------------------------+  |
|  | [Opal] "Nice work! I'll let      |  |
|  |  Mike know you knocked out       |  |
|  |  the pediatrician call."         |  |
|  +----------------------------------+  |
|                                        |
|  +-------------+  +----------------+   |
|  |   Share     |  |     Done       |   |
|  +-------------+  +----------------+   |
|                                        |
+----------------------------------------+
```

---

## 7. Settings & Profile

### 7.1 Settings Menu

```
+----------------------------------------+
|  [<] Settings                          |
|----------------------------------------|
|                                        |
|  +----------------------------------+  |
|  | [Avatar]  Sarah Johnson          |  |
|  |           sarah@email.com        |  |
|  |           [Edit Profile]         |  |
|  +----------------------------------+  |
|                                        |
|  HOUSEHOLD                             |
|  +----------------------------------+  |
|  | Partner                     [>]  |  |
|  | Household Name              [>]  |  |
|  | Invite New Member           [>]  |  |
|  +----------------------------------+  |
|                                        |
|  NOTIFICATIONS                         |
|  +----------------------------------+  |
|  | Morning Briefing     [7:00 AM]   |  |
|  | Evening Handoff      [6:00 PM]   |  |
|  | Wind-Down Mode       [9:00 PM]   |  |
|  | Push Notifications   [Toggle]    |  |
|  +----------------------------------+  |
|                                        |
|  INTEGRATIONS                          |
|  +----------------------------------+  |
|  | Email Forwarding    [Connected]  |  |
|  | Google Calendar     [Connect]    |  |
|  | Apple Reminders     [Connect]    |  |
|  +----------------------------------+  |
|                                        |
|  SUPPORT                               |
|  +----------------------------------+  |
|  | Help & FAQ                  [>]  |  |
|  | Contact Support             [>]  |  |
|  | Privacy Policy              [>]  |  |
|  +----------------------------------+  |
|                                        |
+----------------------------------------+
```

---

## 8. Wind-Down Mode

### 8.1 Wind-Down Active

```
+----------------------------------------+
|                                        |
|                                        |
|                                        |
|               [Moon icon]              |
|                 large                  |
|                                        |
|                                        |
|           Wind-Down Mode               |
|               Active                   |
|                                        |
|                                        |
|       All operations paused.           |
|       Notifications silenced.          |
|                                        |
|                                        |
|  +----------------------------------+  |
|  |                                  |  |
|  | Tomorrow's first priority:       |  |
|  |                                  |  |
|  | Morning school run               |  |
|  | Leave by 7:45 AM                 |  |
|  |                                  |  |
|  +----------------------------------+  |
|                                        |
|                                        |
|        "Rest well. We've got this."   |
|                     - Ollie & Opal     |
|                                        |
|                                        |
|           [Exit Wind-Down]             |
|                                        |
+----------------------------------------+
```

**Specs:**
- Background: Wind-down purple gradient
- Moon icon: 96px, subtle glow animation
- Text: White, centered
- Exit button: Subtle, outline style

---

## 9. Responsive Considerations

### Tablet View (iPad)

```
+--------------------------------------------------------+
|  HOO.                              [O] [Search] [Avatar]|
|---------------------------------------------------------|
|              |                                          |
|  NAVIGATION  |          MAIN CONTENT AREA               |
|              |                                          |
|  [Dashboard] |  +------------------------------------+  |
|  [Tasks]     |  |                                    |  |
|  [Calendar]  |  |    Dashboard / Task Board /        |  |
|  [Groceries] |  |    Whatever screen                 |  |
|  [Settings]  |  |                                    |  |
|              |  |                                    |  |
|              |  +------------------------------------+  |
|              |                                          |
+--------------+------------------------------------------+
```

### Watch View (Apple Watch)

```
+------------------+
|                  |
|  HOO             |
|                  |
|  3 tasks today   |
|                  |
|  NEXT:           |
|  Call plumber    |
|  [Done]          |
|                  |
+------------------+
```

---

## 10. Component Library Reference

### Buttons
```
Primary:    [████████████] - #2D9CDB, white text
Secondary:  [------------] - Outline, #2D9CDB border
Danger:     [████████████] - #E53E3E, white text
Ghost:      [ Text Link  ] - Primary color, no bg
```

### Cards
```
+----------------------------------+
|  Title                      [>]  |  <- Surface card
|  Subtitle or description         |
+----------------------------------+

+----------------------------------+
|  SECTION HEADER                  |  <- Elevated card
|  ============================    |     (white bg, shadow)
|  Content here                    |
+----------------------------------+
```

### Status Indicators
```
Calm:     [========--] Green gradient
Moderate: [========--] Yellow/amber
Elevated: [==========] Orange
Critical: [==========] Red, pulsing
```

### Avatars
```
[Ollie] - Primary color bg, octopus icon
[Opal]  - Secondary color bg, octopus icon
[User]  - Photo or initials, circular
```

---

*Document Version: 1.0*
*Last Updated: January 2026*
