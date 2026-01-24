# HOO User Flows
## Complete User Journey Documentation

---

## 1. Onboarding Flow

### 1.1 Initial Setup (First-Time User)

```
[App Download]
      |
      v
[Welcome Screen]
"Give your home a COO"
Meet Ollie & Opal
      |
      v
[Partner Setup]
"Who runs your home?"
- Solo Mode (single person)
- Partner Mode (invite partner)
      |
      v
[Quick Profile]
- Your name
- Partner name (if applicable)
- Household nickname (optional)
      |
      v
[Connection Setup]
"How should HOO listen?"
- Connect Email (forward receipts, school emails, etc.)
- Connect Calendar
- Connect Reminders/Notes
- Skip for now
      |
      v
[First Capture]
"Tell us something on your mind"
Voice or text input
"Emma's dentist appointment next Tuesday"
      |
      v
[Ollie Confirms]
"Got it! I've added:
- Dentist for Emma
- Tuesday, [date]
- Need any prep?"
      |
      v
[Home Dashboard]
First-time tips overlay
```

### 1.2 Partner Invitation Flow

```
[Partner A invites Partner B]
      |
      v
[Invite Methods]
- SMS Link
- WhatsApp Share
- QR Code
- Email
      |
      v
[Partner B receives invite]
"[Name] wants to run your home together"
      |
      v
[Partner B downloads app]
      |
      v
[Account linking]
Shared household created
      |
      v
[Ollie introduces]
"Welcome! You and [Partner A] are now
co-COOs of [Household Name]"
      |
      v
[Quick sync]
Show existing tasks/info
Partner B can claim tasks
```

---

## 2. Core Capture Flows

### 2.1 Voice Capture

```
[Trigger: Hey Ollie / Tap mic button]
      |
      v
[Listening state]
Animated Ollie listening
      |
      v
[User speaks]
"Remind me to call the plumber tomorrow,
we have a leak under the kitchen sink"
      |
      v
[Processing]
Ollie thinking animation
      |
      v
[Confirmation Card]
+----------------------------------+
| Call plumber                     |
| Tomorrow at 9:00 AM              |
| Context: Kitchen sink leak       |
| Assigned: You                    |
|                                  |
| [Confirm] [Edit] [Add more]      |
+----------------------------------+
      |
      v
[User confirms]
      |
      v
[Added to Operations Board]
```

### 2.2 Email Forward Flow

```
[User receives email]
School newsletter, receipt, appointment confirmation
      |
      v
[Forward to tasks@hoo.app]
      |
      v
[HOO processes email]
Extracts: dates, amounts, action items
      |
      v
[Notification to user]
"Found 3 items in forwarded email"
      |
      v
[User taps notification]
      |
      v
[Review screen]
+----------------------------------+
| From: Lincoln Elementary         |
|                                  |
| Extracted:                       |
| [x] Picture Day - Oct 15        |
| [x] Permission slip due - Oct 10|
| [ ] PTA meeting - Oct 12        |
|     (optional to track)         |
|                                  |
| [Add Selected]                   |
+----------------------------------+
      |
      v
[Items added to relevant areas]
- Calendar: Picture Day
- Tasks: Permission slip
```

### 2.3 Quick Add Flow

```
[Tap + button on any screen]
      |
      v
[Quick Add Modal]
+----------------------------------+
| What's on your mind?             |
|                                  |
| [Voice] [Type] [Scan]            |
|                                  |
| Recent contexts:                 |
| [Groceries] [Kids] [Home] [+]    |
+----------------------------------+
      |
      v
[User types or speaks]
"Buy birthday present for Jake's party"
      |
      v
[Smart parsing]
+----------------------------------+
| Buy birthday present             |
|                                  |
| For: Jake's party               |
| When: [When is the party?]       |
| Budget: [Optional]               |
|                                  |
| [Save] [Add details]             |
+----------------------------------+
```

---

## 3. Daily Operations Flows

### 3.1 Morning Briefing

```
[7:00 AM - Configurable]
      |
      v
[Notification]
"Good morning! Your briefing is ready"
      |
      v
[User opens app / taps notification]
      |
      v
[Morning Briefing Screen]
+----------------------------------+
| Good morning, Sarah              |
| Tuesday, October 15              |
|                                  |
| TODAY'S PRIORITIES               |
| 1. Emma's dentist (3:30 PM)     |
| 2. Grocery run (you're passing   |
|    Whole Foods at 5pm)          |
| 3. Sign permission slip          |
|                                  |
| PARTNER STATUS                   |
| Mike: 3 tasks, leaving work 6pm  |
|                                  |
| HOME STATUS: Calm                |
| No urgent items                  |
|                                  |
| [Start Day] [View Full Board]    |
+----------------------------------+
```

### 3.2 Evening Handoff

```
[6:00 PM - Configurable]
      |
      v
[Notification]
"Evening handoff ready"
      |
      v
[Handoff Screen]
+----------------------------------+
| Evening Briefing                 |
|                                  |
| YOUR PARTNER'S DAY               |
| Sarah handled:                   |
| - Dentist appointment            |
| - Grocery shopping               |
| - 2 phone calls                  |
|                                  |
| NEEDS YOUR ATTENTION             |
| - Kids need dinner (started)    |
| - Permission slip (needs sig)   |
| - Dishwasher needs unloading    |
|                                  |
| SARAH'S ENERGY: Low (20%)       |
| She's been active since 6:30 AM  |
|                                  |
| SUGGESTED FOCUS                  |
| Take point on bedtime routine    |
|                                  |
| [Got it] [See details]           |
+----------------------------------+
```

### 3.3 Task Completion Flow

```
[User completes a task]
      |
      v
[Swipe or tap "Done"]
      |
      v
[Completion confirmation]
+----------------------------------+
| Groceries - Done!               |
|                                  |
| Total: $127.43                   |
| [Add receipt photo?]             |
|                                  |
| Anything to note?                |
| "Store was out of oat milk"     |
|                                  |
| [Complete] [Add follow-up]       |
+----------------------------------+
      |
      v
[If recurring: schedule next]
[Notify partner if relevant]
[Update household stats]
```

---

## 4. Delegation Flows

### 4.1 Task Assignment

```
[User creates/views task]
      |
      v
[Tap "Assign"]
      |
      v
[Assignment Modal]
+----------------------------------+
| Assign: Call plumber             |
|                                  |
| Who should handle this?          |
|                                  |
| [You]  [Partner]  [Either]       |
|                                  |
| When needed by?                  |
| [Today] [Tomorrow] [This week]   |
|                                  |
| Context for them:                |
| "Leak under kitchen sink,        |
|  getting worse. Budget ~$200"    |
|                                  |
| [Assign]                         |
+----------------------------------+
      |
      v
[Partner receives notification]
"Sarah assigned you: Call plumber"
Full context attached
      |
      v
[Partner can:]
- Accept
- Suggest reassignment
- Ask questions
```

### 4.2 Task Negotiation

```
[Partner receives assignment]
      |
      v
[Partner response options]
+----------------------------------+
| Call plumber                     |
| Assigned by: Sarah               |
| Due: Today                       |
|                                  |
| [Accept]                         |
| [Can't today - Suggest tomorrow] |
| [Need more info]                 |
| [Better if you handle]           |
+----------------------------------+
      |
      v
[If negotiation needed]
      |
      v
[Ollie facilitates]
+----------------------------------+
| Mike says:                       |
| "Back-to-back meetings today.    |
|  Can I do this tomorrow AM?"     |
|                                  |
| [Sounds good]                    |
| [It's urgent - let's discuss]    |
| [I'll handle it]                 |
+----------------------------------+
      |
      v
[Resolution logged]
No awkward text threads needed
```

---

## 5. Power Hour Flow

### 5.1 Initiating Power Hour

```
[User has available time]
      |
      v
[Tap "Start Power Hour"]
      |
      v
[Power Hour Setup]
+----------------------------------+
| Power Hour                       |
|                                  |
| How much time do you have?       |
| [15 min] [30 min] [1 hour] [+]   |
|                                  |
| Focus area?                      |
| [Calls] [Errands] [Admin] [Mix]  |
|                                  |
| [Start]                          |
+----------------------------------+
      |
      v
[Power Hour Mode]
+----------------------------------+
| POWER HOUR - 28:42 remaining    |
|                                  |
| Current Task:                    |
| CALL PLUMBER                     |
| Context: Kitchen sink leak       |
| Phone: (555) 123-4567            |
| [Tap to call]                    |
|                                  |
| [Done] [Skip] [5 min break]      |
|                                  |
| Up next:                         |
| - Schedule car service           |
| - RSVP to birthday party         |
+----------------------------------+
      |
      v
[Task completion]
      |
      v
[Next task auto-loads]
      |
      v
[Power Hour Complete]
+----------------------------------+
| Great work!                      |
|                                  |
| You completed:                   |
| - 4 tasks                        |
| - 3 phone calls                  |
| - 45 minutes                     |
|                                  |
| Mental load reduced: 12%         |
|                                  |
| [Share with partner] [Done]      |
+----------------------------------+
```

---

## 6. Grocery/Shopping Flow

### 6.1 Smart List Building

```
[Multiple ways items get added]
      |
+-----+-----+-----+-----+
|     |     |     |     |
Voice Email Scan  Manual
      |     |     |
      v     v     v
[Unified Shopping List]
+----------------------------------+
| Grocery List                     |
| 12 items                         |
|                                  |
| PRODUCE                          |
| [ ] Bananas                      |
| [ ] Spinach                      |
| [ ] Apples (Honeycrisp - Emma)  |
|                                  |
| DAIRY                            |
| [ ] Oat milk (usual brand)       |
| [ ] Greek yogurt                 |
|                                  |
| PANTRY                           |
| [ ] Pasta                        |
| [ ] Olive oil                    |
|                                  |
| [Share list] [Optimize route]    |
+----------------------------------+
```

### 6.2 Store Mode

```
[Approaching store / Manual trigger]
      |
      v
[Store Mode Activated]
+----------------------------------+
| Whole Foods - Store Mode         |
|                                  |
| Optimized for this store:        |
|                                  |
| ENTRANCE                         |
| [ ] Bananas                      |
| [ ] Apples                       |
|                                  |
| BACK WALL                        |
| [ ] Oat milk                     |
| [ ] Greek yogurt                 |
|                                  |
| [Check all] [I'm done]           |
+----------------------------------+
      |
      v
[Location-based item surfacing]
"You're near the pasta aisle -
don't forget olive oil!"
```

---

## 7. Weekly Review Flow

### 7.1 Weekly Recap

```
[Sunday evening - Configurable]
      |
      v
[Weekly Review Prompt]
"Ready for your weekly recap?"
      |
      v
[Weekly Review Screen]
+----------------------------------+
| Week of October 7-13             |
|                                  |
| COMPLETED                        |
| You: 23 tasks                    |
| Partner: 19 tasks                |
| Together: 8 tasks                |
|                                  |
| LOAD BALANCE                     |
| [====|====] 52% / 48%           |
| Great balance this week!         |
|                                  |
| TIME SAVED                       |
| ~4.5 hours vs. manual tracking   |
|                                  |
| PATTERNS NOTICED                 |
| - Most tasks on Tuesday          |
| - Partner handles most calls    |
| - Groceries always last minute  |
|                                  |
| LOOKING AHEAD                    |
| - Emma's birthday (Oct 20)       |
| - Car service due                |
| - School conference              |
|                                  |
| [Plan next week] [Share]         |
+----------------------------------+
```

---

## 8. Wind-Down Mode Flow

### 8.1 Activating Wind-Down

```
[9:00 PM - Configurable / Manual]
      |
      v
[Wind-Down Trigger]
+----------------------------------+
| Time to wind down?               |
|                                  |
| All urgent tasks complete        |
| Tomorrow is prepped              |
|                                  |
| [Activate Wind-Down]             |
| [15 more minutes]                |
+----------------------------------+
      |
      v
[Wind-Down Mode Active]
+----------------------------------+
|                                  |
|         (Moon icon)              |
|                                  |
|     Wind-Down Mode               |
|                                  |
|   All operations paused          |
|   Notifications silenced         |
|                                  |
|   Tomorrow's first task:         |
|   Morning school run             |
|                                  |
|   "Rest well. We've got this."   |
|                                  |
+----------------------------------+
      |
      v
[No notifications until morning]
[Optional: Both partners in wind-down
 triggers "Home Resting" state]
```

---

## 9. Calendar Integration Flow

### 9.1 Event Detected

```
[Calendar event approaching]
"Emma - Dance Recital - Saturday 3pm"
      |
      v
[Ollie prepares context]
      |
      v
[Notification - Day before]
+----------------------------------+
| Upcoming: Dance Recital          |
| Saturday at 3:00 PM              |
|                                  |
| Suggested prep:                  |
| [ ] Pack dance bag               |
| [ ] Charge camera                |
| [ ] Confirm grandma is coming    |
| [ ] Leave by 2:15 PM             |
|                                  |
| [Add these] [I'm set]            |
+----------------------------------+
```

---

## 10. Emergency/Override Flows

### 10.1 Urgent Task

```
[Something urgent comes up]
      |
      v
[Mark as Urgent]
+----------------------------------+
| Mark as URGENT?                  |
|                                  |
| "Pipe burst in basement"         |
|                                  |
| This will:                       |
| - Alert your partner immediately |
| - Move to top of all lists       |
| - Pause non-urgent notifications |
|                                  |
| [Confirm Urgent] [Cancel]        |
+----------------------------------+
      |
      v
[Partner Alert]
Full-screen notification
Requires acknowledgment
      |
      v
[Coordination mode]
Real-time task updates
"Partner is calling plumber"
"You handle kids"
```

### 10.2 Capacity Crisis

```
[System detects overload]
One partner at >90% capacity
Multiple urgent items
Signs of stress
      |
      v
[Gentle intervention]
+----------------------------------+
| Checking in...                   |
|                                  |
| You've got a lot going on.       |
| 12 tasks today, 4 are urgent.    |
|                                  |
| Options:                         |
| [Ask partner for help]           |
| [Prioritize top 3 only]          |
| [Push non-urgent to tomorrow]    |
| [I've got this]                  |
+----------------------------------+
      |
      v
[If "Ask partner"]
      |
      v
[Ollie facilitates]
"Sarah's swamped. Can you take
2-3 tasks this afternoon?"

Shows specific transferable tasks
Partner can accept with one tap
```

---

## 11. Error & Recovery Flows

### 11.1 Missed Task

```
[Task past due, not completed]
      |
      v
[Gentle nudge - not nagging]
+----------------------------------+
| This slipped:                    |
| "RSVP to Jake's party"           |
| Was due: Yesterday               |
|                                  |
| [Do it now]                      |
| [Reschedule]                     |
| [No longer needed]               |
| [Reassign to partner]            |
+----------------------------------+
```

### 11.2 Parsing Error

```
[Voice/email not understood]
      |
      v
[Clarification request]
+----------------------------------+
| I caught most of this:           |
|                                  |
| "Pick up [something] from        |
|  the [somewhere] on Friday"      |
|                                  |
| Can you clarify?                 |
| [Re-record] [Type it out]        |
|                                  |
| Or save as note:                 |
| [Save partial]                   |
+----------------------------------+
```

---

## Visual Flow Legend

```
+----------------------------------+
| Screen/Modal                     |
+----------------------------------+

[Button or Action]

      |
      v     = Flow direction

+-----+-----+
|     |     |  = Multiple paths
v     v

[x] = Checkbox item
[ ] = Unchecked item
```

---

*Document Version: 1.0*
*Last Updated: January 2026*
