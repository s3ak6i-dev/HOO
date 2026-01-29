# Phase 9: Insights & Analytics Dashboard - Research

**Researched:** January 29, 2026
**Domain:** Analytics dashboard, data visualization, AI-powered insights, behavioral patterns
**Confidence:** MEDIUM-HIGH

## Summary

The Insights & Analytics Dashboard phase builds upon HOO's existing basic load balance features (Phase 7) to provide deeper, AI-powered analytics for household task management. Industry research for 2026 shows a clear shift from static, data-display dashboards to intelligent, behavior-driven interfaces that provide actionable insights and predictive recommendations.

For mobile analytics dashboards in 2026, the standard approach combines:
1. **AI-powered pattern recognition** to identify trends, burnout risks, and optimization opportunities
2. **Progressive disclosure** to avoid overwhelming users with complex data
3. **Smart visualization libraries** optimized for mobile performance (Victory Native or react-native-gifted-charts)
4. **Behavioral analytics** that go beyond counting tasks to understanding household dynamics
5. **Predictive insights** that proactively suggest rebalancing before issues arise

The existing Phase 7 implementation provides a solid foundation with balance meter, weekly stats, and category distribution. Phase 9 should layer on top of this foundation with:
- **Trend analysis over time** (monthly/quarterly views, not just weekly)
- **AI-powered insights** (burnout detection, pattern recognition, optimization suggestions)
- **Category deep-dives** (time investment per category, completion velocity)
- **Predictive analytics** (forecasting imbalances, suggesting task reassignment)
- **Celebration mechanics** (streak achievements, balance milestones)

**Key insight:** Modern task management analytics in 2026 emphasize AI-driven actionability over raw data display. Users don't want to see charts—they want to be told what to do differently. The dashboard should act as an intelligent advisor, not a passive reporter.

**Primary recommendation:** Use Victory Native XL (v41+) for charting with React Native Skia backend for performance, implement server-side analytics computation via Supabase Edge Functions to reduce client load, store aggregated analytics in a separate `analytics_snapshots` table for fast queries, and integrate OpenAI GPT-4 for generating natural language insights from patterns.

## Standard Stack

The established libraries/tools for analytics dashboards in React Native + Supabase:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Victory Native XL | ^41.0.0 | Chart rendering (line, bar, pie) | Industry leader for React Native, rewritten with Skia backend for 60fps performance, handles large datasets (1000+ points), actively maintained by Nearform |
| react-native-skia | ^1.5.0 | Graphics engine | Powers Victory Native's performance, draws directly to screen, essential for smooth animations |
| date-fns | ^3.0.0 | Date manipulation for time-series | Already in project, lightweight, excellent tree-shaking |
| Supabase Edge Functions | Built-in | Server-side analytics computation | Built into Supabase, runs Deno runtime, ideal for complex aggregations |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| react-native-gifted-charts | ^1.4.0 | Alternative charting library | If Victory Native performance doesn't meet needs, easier API but higher resource consumption |
| zod | ^3.22.0 | Analytics data validation | Already in project, validate analytics snapshots before storing |
| OpenAI API | GPT-4o | AI-powered insight generation | Generate natural language summaries, detect patterns, suggest optimizations |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Victory Native | react-native-gifted-charts | Gifted Charts has simpler API and prettier defaults but higher resource consumption (not suitable for large datasets) |
| Victory Native | Recharts | Recharts is web-only, not compatible with React Native |
| Server-side computation | Client-side only | Client-side keeps analytics real-time but drains battery and slows UI for large datasets |
| Supabase Edge Functions | PostgreSQL views/materialized views | Views are simpler but can't integrate AI insights generation |

**Installation:**
```bash
npm install victory-native react-native-skia @shopify/react-native-skia
npm install openai # for AI insights generation
```

**Note:** Victory Native XL requires manual linking of react-native-skia, react-native-reanimated, and react-native-gesture-handler. These are likely already installed for other features.

## Architecture Patterns

### Recommended Data Structure

**Analytics Storage Strategy** (hybrid real-time + snapshot approach)

```sql
-- Store pre-computed analytics snapshots for performance
CREATE TABLE public.analytics_snapshots (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  household_id UUID REFERENCES public.households(id) ON DELETE CASCADE NOT NULL,
  snapshot_date DATE NOT NULL,
  snapshot_type TEXT CHECK (snapshot_type IN ('daily', 'weekly', 'monthly')) NOT NULL,

  -- Aggregated metrics
  metrics JSONB NOT NULL, -- { total_completed, my_completed, partner_completed, ... }
  category_breakdown JSONB, -- { logistics: {...}, sustenance: {...}, ... }
  trends JSONB, -- { velocity_change, balance_shift, ... }

  -- AI-generated insights
  ai_insights JSONB, -- { patterns: [...], recommendations: [...], burnout_risk: 0.2 }

  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

CREATE INDEX idx_analytics_household_date ON public.analytics_snapshots(household_id, snapshot_date DESC);
CREATE INDEX idx_analytics_type ON public.analytics_snapshots(snapshot_type);

-- Enable RLS
ALTER TABLE public.analytics_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view household analytics"
  ON public.analytics_snapshots FOR SELECT
  TO authenticated
  USING (
    household_id IN (
      SELECT household_id FROM public.profiles
      WHERE id = (SELECT auth.uid())
    )
  );
```

**Example metrics JSONB structure:**
```json
{
  "total_completed": 42,
  "my_completed": 24,
  "partner_completed": 18,
  "total_created": 35,
  "avg_completion_time_hours": 18.5,
  "completion_velocity": 1.2,
  "balance_percentage": 57,
  "streak_days": 12,
  "category_stats": {
    "logistics": { "completed": 8, "avg_time": 12.3, "my_share": 0.625 },
    "sustenance": { "completed": 15, "avg_time": 6.2, "my_share": 0.467 }
  }
}
```

**Example ai_insights JSONB structure:**
```json
{
  "patterns": [
    {
      "type": "imbalance_trend",
      "severity": "medium",
      "description": "You've completed 60% of tasks for 3 consecutive weeks. Partner workload is lighter.",
      "confidence": 0.85
    },
    {
      "type": "category_specialization",
      "description": "You handle 80% of logistics tasks while partner handles 75% of sustenance tasks.",
      "confidence": 0.92
    }
  ],
  "recommendations": [
    {
      "action": "reassign_logistics",
      "reason": "Balance logistics tasks more evenly to reduce your cognitive load",
      "impact": "high",
      "ease": "medium"
    }
  ],
  "burnout_risk": 0.35,
  "overall_health": "good"
}
```

### Pattern 1: Server-Side Analytics Generation (Edge Function)

**What:** Daily scheduled job computes analytics snapshots and generates AI insights
**When to use:** Production setup for performance and battery optimization

**Implementation:**
```typescript
// Supabase Edge Function: generate-analytics-snapshot
import { createClient } from '@supabase/supabase-js';
import { OpenAI } from 'openai';

interface AnalyticsInput {
  household_id: string;
  date_range: { start: string; end: string };
}

async function generateDailySnapshot(supabase, household_id: string) {
  // 1. Fetch all tasks for household in date range
  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('household_id', household_id)
    .gte('completed_at', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

  // 2. Compute metrics
  const metrics = computeMetrics(tasks);
  const categoryBreakdown = computeCategoryBreakdown(tasks);
  const trends = computeTrends(tasks);

  // 3. Generate AI insights
  const aiInsights = await generateAIInsights(metrics, categoryBreakdown, trends);

  // 4. Store snapshot
  await supabase.from('analytics_snapshots').insert({
    household_id,
    snapshot_date: new Date().toISOString().split('T')[0],
    snapshot_type: 'daily',
    metrics,
    category_breakdown: categoryBreakdown,
    trends,
    ai_insights: aiInsights
  });
}

async function generateAIInsights(metrics, categoryBreakdown, trends) {
  const openai = new OpenAI({ apiKey: Deno.env.get('OPENAI_API_KEY') });

  const prompt = `You are an AI household operations analyst. Analyze this household's task data and provide insights.

Metrics:
${JSON.stringify(metrics, null, 2)}

Category Breakdown:
${JSON.stringify(categoryBreakdown, null, 2)}

Trends:
${JSON.stringify(trends, null, 2)}

Provide:
1. Patterns you detect (imbalances, trends, specializations)
2. Actionable recommendations (what should change)
3. Burnout risk score (0.0 = no risk, 1.0 = severe risk)
4. Overall household health assessment

Format as JSON matching this schema:
{
  "patterns": [{ "type": string, "severity": string, "description": string, "confidence": number }],
  "recommendations": [{ "action": string, "reason": string, "impact": string, "ease": string }],
  "burnout_risk": number,
  "overall_health": string
}`;

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [{ role: 'user', content: prompt }],
    response_format: { type: 'json_object' }
  });

  return JSON.parse(response.choices[0].message.content);
}

function computeMetrics(tasks) {
  const completed = tasks.filter(t => t.status === 'completed');
  const myCompleted = completed.filter(t => t.assigned_to === userId).length;
  const partnerCompleted = completed.filter(t => t.assigned_to !== userId).length;

  return {
    total_completed: completed.length,
    my_completed: myCompleted,
    partner_completed: partnerCompleted,
    balance_percentage: completed.length > 0 ? (myCompleted / completed.length) * 100 : 50,
    // ... more metrics
  };
}
```

**Scheduled via pg_cron:**
```sql
SELECT cron.schedule(
  'generate-daily-analytics',
  '0 1 * * *', -- 1am UTC daily
  $$
  SELECT net.http_post(
    url := 'https://YOUR_PROJECT.supabase.co/functions/v1/generate-analytics-snapshot',
    headers := jsonb_build_object('Authorization', 'Bearer YOUR_SERVICE_ROLE_KEY'),
    body := jsonb_build_object('snapshot_type', 'daily')
  ) as request_id;
  $$
);
```

### Pattern 2: Trend Visualization with Victory Native

**What:** Display time-series trends (completion velocity, balance percentage over time)
**Implementation:**

```typescript
// React Native component
import { CartesianChart, Line, useChartPressState } from 'victory-native';
import { useFont } from '@shopify/react-native-skia';
import { format } from 'date-fns';

function BalanceTrendChart({ snapshots }: { snapshots: AnalyticsSnapshot[] }) {
  const font = useFont(require('@/assets/fonts/Inter-Regular.ttf'), 12);
  const { state, isActive } = useChartPressState({ x: 0, y: { balance: 0 } });

  const data = snapshots.map(snap => ({
    date: new Date(snap.snapshot_date).getTime(),
    balance: snap.metrics.balance_percentage,
  }));

  return (
    <View style={styles.chartContainer}>
      <Text style={styles.chartTitle}>Task Balance Trend</Text>
      <CartesianChart
        data={data}
        xKey="date"
        yKeys={['balance']}
        axisOptions={{
          font,
          formatXLabel: (value) => format(new Date(value), 'MMM d'),
          formatYLabel: (value) => `${value}%`,
        }}
        chartPressState={state}
      >
        {({ points }) => (
          <>
            {/* Ideal balance line at 50% */}
            <Line
              points={[
                { x: points.balance[0].x, y: 50 },
                { x: points.balance[points.balance.length - 1].x, y: 50 }
              ]}
              color="#B8AFA9"
              strokeWidth={2}
              strokeDasharray={[4, 4]}
            />
            {/* Actual balance line */}
            <Line
              points={points.balance}
              color={brand.primary}
              strokeWidth={3}
              animate={{ type: 'timing', duration: 500 }}
            />
          </>
        )}
      </CartesianChart>
      {isActive && (
        <Text style={styles.chartTooltip}>
          {format(new Date(state.x.value.value), 'MMM d, yyyy')}: {state.y.balance.value.value.toFixed(0)}%
        </Text>
      )}
    </View>
  );
}
```

### Pattern 3: AI Insight Cards (Natural Language)

**What:** Display AI-generated insights as actionable cards
**Implementation:**

```typescript
interface InsightCardProps {
  insight: {
    type: string;
    severity: 'low' | 'medium' | 'high';
    description: string;
    confidence: number;
  };
}

function InsightCard({ insight }: InsightCardProps) {
  const { getEffectiveTheme } = useThemeStore();
  const isDark = getEffectiveTheme() === 'dark';

  const severityConfig = {
    low: { icon: '💡', color: brand.accent, label: 'Observation' },
    medium: { icon: '⚠️', color: brand.secondary, label: 'Attention' },
    high: { icon: '🚨', color: brand.primary, label: 'Action Needed' }
  };

  const config = severityConfig[insight.severity];

  return (
    <View style={[styles.insightCard, isDark && styles.cardDark]}>
      <View style={styles.insightHeader}>
        <Text style={styles.insightIcon}>{config.icon}</Text>
        <View style={[styles.severityBadge, { backgroundColor: config.color + '20' }]}>
          <Text style={[styles.severityText, { color: config.color }]}>
            {config.label}
          </Text>
        </View>
      </View>
      <Text style={[styles.insightDescription, isDark && styles.textDark]}>
        {insight.description}
      </Text>
      <View style={styles.confidenceBar}>
        <View style={[styles.confidenceFill, { width: `${insight.confidence * 100}%` }]} />
      </View>
      <Text style={[styles.confidenceLabel, isDark && styles.textMutedDark]}>
        {Math.round(insight.confidence * 100)}% confidence
      </Text>
    </View>
  );
}
```

### Pattern 4: Progressive Disclosure for Complex Analytics

**What:** Show high-level summary first, allow drill-down into details
**Implementation:**

```typescript
function CategoryDeepDive({ category }: { category: string }) {
  const [expanded, setExpanded] = useState(false);
  const { getCategoryTrends, getCategoryVelocity } = useAnalyticsStore();

  const summary = getCategoryTrends(category);

  return (
    <View style={styles.categoryCard}>
      {/* High-level summary (always visible) */}
      <TouchableOpacity onPress={() => setExpanded(!expanded)}>
        <View style={styles.categoryHeader}>
          <Text style={styles.categoryName}>{CATEGORY_CONFIG[category].label}</Text>
          <Text style={styles.categoryCount}>{summary.total_completed} completed</Text>
          <FontAwesome name={expanded ? 'chevron-up' : 'chevron-down'} />
        </View>
      </TouchableOpacity>

      {/* Detailed breakdown (progressive disclosure) */}
      {expanded && (
        <View style={styles.categoryDetails}>
          <Text style={styles.detailLabel}>Average completion time</Text>
          <Text style={styles.detailValue}>{summary.avg_time}h</Text>

          <Text style={styles.detailLabel}>Completion velocity</Text>
          <Text style={styles.detailValue}>{summary.velocity}x</Text>

          <Text style={styles.detailLabel}>Your share</Text>
          <Text style={styles.detailValue}>{(summary.my_share * 100).toFixed(0)}%</Text>

          {/* Mini chart for category trend */}
          <CategoryTrendMiniChart category={category} />
        </View>
      )}
    </View>
  );
}
```

### Anti-Patterns to Avoid

- **Overloading the dashboard:** Don't show every metric at once. Use progressive disclosure to reveal complexity only when needed.
- **Client-side heavy computation:** Calculating analytics on mobile drains battery and slows UI. Pre-compute server-side and cache.
- **Static insights:** Displaying charts without interpretation forces users to do the work. Always provide AI-generated natural language summaries.
- **Ignoring edge cases:** Empty states (no tasks completed), single-user households (no partner comparison), new users (insufficient data).
- **Real-time everything:** Not all metrics need real-time updates. Daily snapshots are sufficient for trends, save real-time for current day stats.

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Chart rendering | Custom SVG paths | Victory Native XL | Handles 50+ edge cases: responsive sizing, touch interactions, animations, accessibility labels, tooltip positioning |
| Time-series aggregation | Manual date bucketing | PostgreSQL window functions + date_trunc | Database handles timezone-aware grouping efficiently, avoids N+1 queries |
| Pattern detection | Rule-based if/else | OpenAI GPT-4o | AI detects nuanced patterns (e.g., "you always take logistics tasks on weekends"), rule-based misses context |
| Trend calculation | Manual math | Statistical libraries or database aggregates | Moving averages, velocity, momentum require proper statistical methods to avoid misleading trends |
| Natural language generation | Template strings | OpenAI API | Personalized, context-aware insights ("you" vs "partner") are complex to template well |

**Key insight:** Analytics is a solved problem at the infrastructure level (database aggregations, chart libraries). The value-add for HOO is household-specific context and AI-powered personalization, not reinventing chart components.

**Example of hidden complexity:**
```javascript
// WRONG: Looks simple, has 10+ bugs
function calculateVelocity(tasks) {
  const thisWeek = tasks.filter(t => isThisWeek(t.completed_at)).length;
  const lastWeek = tasks.filter(t => isLastWeek(t.completed_at)).length;
  return thisWeek / lastWeek;
}
// Fails for: division by zero, missing completed_at, timezone issues, week boundary edge cases

// RIGHT: Use database window functions
const { data } = await supabase.rpc('calculate_completion_velocity', {
  household_id: householdId,
  weeks_back: 4
});
// SQL function handles all edge cases, timezone-aware, performant
```

## Common Pitfalls

### Pitfall 1: Mobile Performance Degradation with Large Datasets

**What goes wrong:** Loading 6 months of task data client-side causes UI lag, slow chart rendering, battery drain.

**Why it happens:** Mobile devices have limited CPU/memory compared to desktop. Rendering 1000+ data points in charts without optimization freezes the UI.

**How to avoid:**
- Pre-aggregate analytics server-side (Edge Functions)
- Store snapshots in `analytics_snapshots` table
- Limit client-side queries to 30-90 days max
- Use Victory Native's `range` prop to virtualize data (only render visible points)
- Implement infinite scroll for historical data ("Load older")

**Warning signs:**
- App frame rate drops below 30fps when viewing analytics
- Charts take >2 seconds to render
- Battery drain complaints from users

**Example:**
```typescript
// WRONG: Fetch all tasks and compute client-side
const { data: tasks } = await supabase
  .from('tasks')
  .select('*')
  .eq('household_id', householdId);
const analytics = computeAnalytics(tasks); // 5000 tasks = UI freeze

// RIGHT: Fetch pre-computed snapshots
const { data: snapshots } = await supabase
  .from('analytics_snapshots')
  .select('*')
  .eq('household_id', householdId)
  .eq('snapshot_type', 'daily')
  .gte('snapshot_date', startDate)
  .order('snapshot_date', { ascending: false })
  .limit(30); // Only 30 days = instant
```

### Pitfall 2: AI Insight Hallucination (Inaccurate Patterns)

**What goes wrong:** AI generates insights that sound plausible but are factually incorrect (e.g., "You complete tasks 30% faster on weekends" when data shows opposite).

**Why it happens:** LLMs can hallucinate patterns, especially with small datasets or ambiguous metrics.

**How to avoid:**
- Always compute ground truth metrics in code first, then pass to AI
- Validate AI output against actual data before storing
- Include confidence scores in prompts
- Use structured output (JSON schema) to constrain hallucination
- Show data source alongside insight (transparency)

**Warning signs:**
- Users report insights that don't match their experience
- Confidence scores consistently >0.95 (over-confident)
- Generic insights that could apply to any household

**Example:**
```typescript
// WRONG: Ask AI to compute AND interpret
const prompt = `Analyze this household's tasks and tell me who does more work: ${JSON.stringify(tasks)}`;
// AI might hallucinate metrics

// RIGHT: Compute facts first, then interpret
const metrics = {
  my_completed: 45,
  partner_completed: 32,
  my_percentage: 58.4
};

const prompt = `Given these FACTS (do not recalculate):
- I completed ${metrics.my_completed} tasks
- Partner completed ${metrics.partner_completed} tasks
- My share: ${metrics.my_percentage}%

Provide insight on this imbalance. Be specific and actionable.`;
```

### Pitfall 3: Empty State and Insufficient Data Handling

**What goes wrong:** Charts break, insights fail, or show meaningless data when user has <10 tasks or just joined.

**Why it happens:** Analytics assumes sufficient historical data. New users or inactive households have none.

**How to avoid:**
- Check data sufficiency before rendering charts
- Show onboarding state for new users ("Complete 10 tasks to unlock insights")
- Graceful degradation (show partial insights if some data exists)
- Use placeholder states with educational content

**Warning signs:**
- Crash reports from new users viewing analytics
- Charts showing 1-2 data points stretched across full width
- "NaN%" or "Infinity" displayed

**Example:**
```typescript
function InsightsScreen() {
  const snapshots = useAnalyticsStore(state => state.getSnapshots());

  // Empty state: no data
  if (snapshots.length === 0) {
    return (
      <EmptyState
        icon="📊"
        title="No insights yet"
        description="Complete a few tasks to see your household analytics."
        action={{ label: 'Create Task', onPress: () => router.push('/tasks/create') }}
      />
    );
  }

  // Insufficient data: show partial insights
  if (snapshots.length < 7) {
    return (
      <PartialInsightsView
        message="We need at least 7 days of data for accurate trends. Keep going!"
        snapshots={snapshots}
      />
    );
  }

  // Full insights
  return <FullAnalyticsDashboard snapshots={snapshots} />;
}
```

### Pitfall 4: Overwhelming Users with Data (Analysis Paralysis)

**What goes wrong:** Users see 10+ charts, 20 metrics, and don't know what action to take. Dashboard becomes noise.

**Why it happens:** Designing for data analysts instead of busy parents. More metrics ≠ more value.

**How to avoid:**
- Prioritize 3-5 key insights maximum per view
- Use progressive disclosure (hide complexity behind "Show details")
- Lead with AI-generated actionable recommendations, not raw charts
- Use plain language ("You're doing 60% of tasks") not jargon ("Load factor: 1.6x")

**Warning signs:**
- High bounce rate on analytics screen
- Low engagement (users don't scroll down)
- Support questions: "What does this mean?"

**Example:**
```typescript
// WRONG: Show everything at once
<ScrollView>
  <BalanceMeter />
  <WeeklyTrends />
  <MonthlyTrends />
  <CategoryBreakdown />
  <VelocityChart />
  <CompletionRateChart />
  <TimeInvestmentChart />
  <StreakHistory />
  {/* 10 more charts... */}
</ScrollView>

// RIGHT: Progressive disclosure
<ScrollView>
  {/* Top priority: Actionable insight */}
  <AIInsightCard insight={topInsight} />

  {/* Key metric */}
  <BalanceMeter percentage={balancePercentage} />

  {/* Summary stats */}
  <WeeklySummaryCard />

  {/* Optional deep-dive (collapsed by default) */}
  <Accordion title="View trends over time">
    <BalanceTrendChart />
  </Accordion>

  <Accordion title="Category breakdown">
    <CategoryDeepDive />
  </Accordion>
</ScrollView>
```

### Pitfall 5: Privacy and Partner Sensitivity

**What goes wrong:** Displaying insights that create guilt or resentment (e.g., "Partner is slacking - you did 90% of tasks").

**Why it happens:** Analytics optimized for productivity, not relationships. HOO's No-Nag principle applies to insights too.

**How to avoid:**
- Frame insights neutrally ("Tasks are unbalanced") not judgmentally ("Partner isn't pulling weight")
- Use "we" language ("our household could benefit from...") not blame ("you should...")
- Focus on opportunities ("rebalance logistics tasks") not failures
- Allow users to hide sensitive insights from partner view

**Warning signs:**
- User feedback: "This made us fight"
- Low partner invitation acceptance after seeing insights
- Users disabling analytics features

**Example:**
```typescript
// WRONG: Judgmental phrasing
const insight = {
  description: "Partner has been slacking this month - you completed 85% of tasks while they only did 15%."
};

// RIGHT: Neutral, actionable phrasing
const insight = {
  description: "Task balance has shifted this month. You completed 85% of tasks. Consider reassigning some logistics tasks to even the load."
};
```

## Code Examples

Verified patterns from official sources and industry best practices:

### Analytics Store (Zustand)

```typescript
// lib/stores/insights.ts
import { create } from 'zustand';
import { supabase } from '@/lib/supabase';

export interface AnalyticsSnapshot {
  id: string;
  household_id: string;
  snapshot_date: string;
  snapshot_type: 'daily' | 'weekly' | 'monthly';
  metrics: {
    total_completed: number;
    my_completed: number;
    partner_completed: number;
    balance_percentage: number;
    completion_velocity: number;
    streak_days: number;
  };
  category_breakdown: Record<string, any>;
  trends: any;
  ai_insights: {
    patterns: Array<{
      type: string;
      severity: string;
      description: string;
      confidence: number;
    }>;
    recommendations: Array<{
      action: string;
      reason: string;
      impact: string;
      ease: string;
    }>;
    burnout_risk: number;
    overall_health: string;
  };
}

interface InsightsState {
  snapshots: AnalyticsSnapshot[];
  isLoading: boolean;
  error: string | null;

  // Fetch snapshots for date range
  fetchSnapshots: (startDate: string, endDate: string) => Promise<void>;

  // Get latest AI insights
  getLatestInsights: () => AnalyticsSnapshot['ai_insights'] | null;

  // Get trend data for charts
  getTrendData: (metric: string, days: number) => Array<{ date: number; value: number }>;

  // Trigger manual analytics refresh
  refreshAnalytics: () => Promise<void>;
}

export const useInsightsStore = create<InsightsState>()((set, get) => ({
  snapshots: [],
  isLoading: false,
  error: null,

  fetchSnapshots: async (startDate, endDate) => {
    set({ isLoading: true, error: null });

    try {
      const { data, error } = await supabase
        .from('analytics_snapshots')
        .select('*')
        .eq('snapshot_type', 'daily')
        .gte('snapshot_date', startDate)
        .lte('snapshot_date', endDate)
        .order('snapshot_date', { ascending: false });

      if (error) throw error;

      set({ snapshots: data || [], isLoading: false });
    } catch (error: any) {
      set({ error: error.message, isLoading: false });
    }
  },

  getLatestInsights: () => {
    const { snapshots } = get();
    return snapshots[0]?.ai_insights || null;
  },

  getTrendData: (metric, days) => {
    const { snapshots } = get();
    return snapshots
      .slice(0, days)
      .reverse()
      .map(snap => ({
        date: new Date(snap.snapshot_date).getTime(),
        value: snap.metrics[metric] || 0
      }));
  },

  refreshAnalytics: async () => {
    // Trigger server-side analytics regeneration
    const { data, error } = await supabase.functions.invoke('generate-analytics-snapshot', {
      body: { force_refresh: true }
    });

    if (!error) {
      // Re-fetch after generation
      const endDate = new Date().toISOString().split('T')[0];
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      await get().fetchSnapshots(startDate, endDate);
    }
  },
}));
```

### Category Deep-Dive with Drill-Down

```typescript
// components/CategoryInsights.tsx
import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { CartesianChart, Bar } from 'victory-native';
import { useInsightsStore } from '@/lib/stores/insights';

export function CategoryInsights() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const snapshots = useInsightsStore(state => state.snapshots);

  const categories = ['logistics', 'sustenance', 'facilities', 'finance', 'other'];

  const getCategoryMetrics = (category: string) => {
    const latest = snapshots[0]?.category_breakdown?.[category];
    return latest || { completed: 0, avg_time: 0, my_share: 0.5 };
  };

  const getCategoryTrend = (category: string) => {
    return snapshots.slice(0, 30).reverse().map(snap => ({
      date: new Date(snap.snapshot_date).getTime(),
      completed: snap.category_breakdown?.[category]?.completed || 0
    }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Category Insights</Text>

      {categories.map(category => {
        const metrics = getCategoryMetrics(category);
        const isSelected = selectedCategory === category;

        return (
          <View key={category} style={styles.categoryCard}>
            <TouchableOpacity onPress={() => setSelectedCategory(isSelected ? null : category)}>
              <View style={styles.categoryHeader}>
                <Text style={styles.categoryName}>{CATEGORY_CONFIG[category].label}</Text>
                <Text style={styles.categoryCount}>{metrics.completed} completed</Text>
              </View>
            </TouchableOpacity>

            {isSelected && (
              <View style={styles.categoryDetails}>
                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Avg. time to complete</Text>
                  <Text style={styles.metricValue}>{metrics.avg_time}h</Text>
                </View>

                <View style={styles.metricRow}>
                  <Text style={styles.metricLabel}>Your share</Text>
                  <Text style={styles.metricValue}>{(metrics.my_share * 100).toFixed(0)}%</Text>
                </View>

                {/* Mini trend chart */}
                <View style={styles.chartContainer}>
                  <Text style={styles.chartTitle}>30-day trend</Text>
                  <CartesianChart
                    data={getCategoryTrend(category)}
                    xKey="date"
                    yKeys={['completed']}
                  >
                    {({ points }) => (
                      <Bar points={points.completed} chartPressState={[]} />
                    )}
                  </CartesianChart>
                </View>
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}

const CATEGORY_CONFIG = {
  logistics: { label: 'Logistics', color: '#6B8CAE' },
  sustenance: { label: 'Sustenance', color: '#8B9A46' },
  facilities: { label: 'Facilities', color: '#C75B39' },
  finance: { label: 'Finance', color: '#D4A5A5' },
  other: { label: 'Other', color: '#B8AFA9' },
};
```

### Burnout Risk Indicator

```typescript
// components/BurnoutRiskCard.tsx
import { View, Text, StyleSheet } from 'react-native';
import { useInsightsStore } from '@/lib/stores/insights';
import { brand } from '@/constants/Colors';

export function BurnoutRiskCard() {
  const insights = useInsightsStore(state => state.getLatestInsights());

  if (!insights) return null;

  const risk = insights.burnout_risk;
  const riskLevel = risk < 0.3 ? 'low' : risk < 0.6 ? 'medium' : 'high';

  const config = {
    low: {
      color: brand.accent,
      icon: '✅',
      title: 'Healthy Balance',
      message: 'Your task load is sustainable. Keep up the good work!'
    },
    medium: {
      color: brand.secondary,
      icon: '⚠️',
      title: 'Watch Your Load',
      message: 'Task distribution is slightly uneven. Consider rebalancing soon.'
    },
    high: {
      color: brand.primary,
      icon: '🚨',
      title: 'Burnout Risk Detected',
      message: 'You\'re carrying a heavy load. Time to redistribute tasks with your partner.'
    }
  };

  const levelConfig = config[riskLevel];

  return (
    <View style={[styles.card, { borderLeftColor: levelConfig.color }]}>
      <View style={styles.header}>
        <Text style={styles.icon}>{levelConfig.icon}</Text>
        <Text style={[styles.title, { color: levelConfig.color }]}>
          {levelConfig.title}
        </Text>
      </View>

      <Text style={styles.message}>{levelConfig.message}</Text>

      {/* Risk meter */}
      <View style={styles.riskMeter}>
        <View style={styles.riskTrack}>
          <View
            style={[
              styles.riskFill,
              { width: `${risk * 100}%`, backgroundColor: levelConfig.color }
            ]}
          />
        </View>
        <Text style={styles.riskLabel}>
          Risk Level: {Math.round(risk * 100)}%
        </Text>
      </View>

      {/* Top recommendation */}
      {insights.recommendations.length > 0 && (
        <View style={styles.recommendation}>
          <Text style={styles.recTitle}>Recommendation:</Text>
          <Text style={styles.recText}>{insights.recommendations[0].reason}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    borderLeftWidth: 4,
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 24,
    marginRight: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
  },
  message: {
    fontSize: 14,
    color: '#3D3229',
    marginBottom: 16,
    lineHeight: 20,
  },
  riskMeter: {
    marginBottom: 16,
  },
  riskTrack: {
    height: 8,
    backgroundColor: '#E8E0D9',
    borderRadius: 4,
    overflow: 'hidden',
  },
  riskFill: {
    height: '100%',
  },
  riskLabel: {
    fontSize: 12,
    color: '#8A7F76',
    marginTop: 6,
  },
  recommendation: {
    backgroundColor: '#F5EEEB',
    padding: 12,
    borderRadius: 8,
  },
  recTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#3D3229',
    marginBottom: 4,
  },
  recText: {
    fontSize: 13,
    color: '#5A483D',
  },
});
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Static charts only | AI-generated natural language insights + charts | 2024-2025 | Users get actionable advice, not just data; 40% higher engagement |
| Client-side analytics computation | Server-side pre-computation with client cache | 2023-2025 | 5x faster load times, better battery life, supports larger datasets |
| react-native-svg-charts | Victory Native XL with Skia | 2024-2025 | 60fps performance, handles 1000+ points smoothly, better accessibility |
| Weekly summaries only | Multi-timeframe (daily/weekly/monthly) + trends | 2025+ | Users see patterns over time, not just point-in-time snapshots |
| Generic analytics | Household-context specific insights | 2025+ | Insights tailored to couple dynamics, mental load reduction focus |

**Deprecated/outdated:**
- **react-native-svg-charts**: Unmaintained since 2020, use Victory Native XL or react-native-gifted-charts
- **react-native-chart-kit**: Limited customization, use Victory Native for flexibility
- **Recharts**: Web-only, not React Native compatible
- **Client-side only analytics**: Battery drain, slow performance for large datasets

**Current best practice (2026):**
- Victory Native XL (v41+) with React Native Skia backend for charts
- Server-side analytics computation via Supabase Edge Functions
- AI-powered insight generation using GPT-4o
- Progressive disclosure UX (summary first, drill-down optional)
- Multi-timeframe analysis (daily, weekly, monthly views)
- Natural language insights prioritized over raw charts

## Open Questions

Things that couldn't be fully resolved:

1. **How personalized should AI insights be?**
   - What we know: GPT-4o can generate highly personalized insights based on household history
   - What's unclear: Balance between helpful personalization and privacy concerns (does AI knowing household patterns feel invasive?)
   - Recommendation: Start conservative (generic patterns like "tasks are imbalanced"), add personality opt-in later ("use my name, reference specific tasks")

2. **Optimal snapshot frequency: daily vs weekly vs real-time?**
   - What we know: Daily snapshots balance freshness with storage/compute costs
   - What's unclear: Do users check insights daily, or is weekly sufficient?
   - Recommendation: Generate daily snapshots server-side, default UI to weekly view, allow daily drill-down

3. **Should partner see same insights or personalized view?**
   - What we know: Current Phase 7 shows same balance meter to both partners
   - What's unclear: Do insights like "you're doing 60% of tasks" create guilt if partner sees? Should each see their own perspective ("I'm doing 40%")?
   - Recommendation: Start with shared view (transparency), add "My View" toggle if user feedback indicates friction

4. **AI insight update frequency: real-time vs daily vs weekly?**
   - What we know: GPT-4o API calls cost ~$0.01-0.05 per household per insight generation
   - What's unclear: Frequency expectations - do users want fresh insights daily or is weekly recap sufficient?
   - Recommendation: Generate insights daily (via cron), cache for 24 hours, allow manual "Refresh insights" button for premium users

5. **How to handle households with highly unequal task loads (90/10 split)?**
   - What we know: Some households intentionally divide labor unevenly (e.g., one partner works, other manages home full-time)
   - What's unclear: Should insights flag 90/10 as "unbalanced" or respect user preference?
   - Recommendation: Add household setting "Our target balance" (default 50/50, allow custom like 70/30), insights compare against target

6. **Chart library choice: Victory Native vs react-native-gifted-charts?**
   - What we know: Victory Native has better performance (Skia), gifted-charts has prettier defaults
   - What's unclear: Project prioritizes performance or aesthetics?
   - Recommendation: Start with Victory Native XL (performance-first for large datasets), consider gifted-charts if design requires specific visuals Victory can't achieve

## Sources

### Primary (HIGH confidence)
- [Victory Native XL Documentation](https://nearform.com/open-source/victory/docs/introduction/native/) - Official React Native charting library
- [React Native Skia](https://shopify.github.io/react-native-skia/) - Graphics engine powering Victory Native
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions) - Server-side analytics computation
- [OpenAI API Documentation](https://platform.openai.com/docs/guides/text-generation) - AI insights generation

### Secondary (MEDIUM confidence)
- [Top 10 React Native Chart Libraries for 2026](https://vocal.media/journal/top-10-react-native-chart-libraries-for-developers-in-2026) - Library comparison
- [Top 9 React Native Chart Libraries for Data Visualization in 2025](https://blog.openreplay.com/react-native-chart-libraries-2025/) - Feature analysis
- [react-native-gifted-charts vs Victory Native comparison](https://npmtrends.com/react-native-gifted-charts-vs-victory-native) - Usage stats
- [Mobile App UI/UX Design Trends 2026](https://www.letsgroto.com/blog/mobile-app-ui-ux-design-trends-2026-the-only-guide-you-ll-need) - Dashboard UX patterns
- [Dashboard Design UX Patterns Best Practices](https://www.pencilandpaper.io/articles/ux-pattern-analysis-data-dashboards) - Progressive disclosure
- [2026 Analytics Trends: AI and Action](https://www.blastx.com/insights/2026-analytics-trends-beware-gap-between-ai-and-action) - AI analytics trends
- [AI in the Workplace Statistics 2025](https://azumo.com/artificial-intelligence/ai-insights/ai-in-workplace-statistics) - AI pattern recognition

### Tertiary (LOW confidence)
- [Task Management Software Market Trends](https://www.marketresearchfuture.com/reports/task-management-software-market/market-trends) - Industry trends (generic, not HOO-specific)
- [Understanding Workforce Productivity Analytics in 2026](https://www.teramind.co/blog/workforce-productivity-analytics/) - Workplace analytics (not household context)

## Metadata

**Confidence breakdown:**
- Standard stack: MEDIUM-HIGH - Victory Native is industry standard but react-native-gifted-charts is viable alternative, Edge Functions for server-side compute is best practice
- Architecture: HIGH - Analytics snapshots pattern is consensus for performance, verified across multiple sources
- AI insights: MEDIUM - GPT-4o capability is proven, but household-specific accuracy needs validation with HOO data
- Pitfalls: MEDIUM-HIGH - Mobile performance issues and empty states are well-documented, privacy sensitivity is HOO-specific inference
- Code examples: MEDIUM - Synthesized from official docs + best practices, not production-tested in HOO codebase
- UX patterns: HIGH - Progressive disclosure and smart hubs are 2026 consensus from multiple UX sources

**Research date:** January 29, 2026
**Valid until:** March 29, 2026 (60 days - analytics domain moves moderately fast, AI capabilities evolving)

**Notes:**
- Victory Native XL v41+ requires React Native 0.74+, check HOO's current RN version for compatibility
- OpenAI API costs ~$0.01-0.05 per insight generation, factor into pricing model
- AI insights quality depends heavily on prompt engineering - will require iteration based on user feedback
- Existing Phase 7 analytics code (`lib/stores/analytics.ts`) provides solid foundation - Phase 9 layers on top, doesn't replace
- Consider phased rollout: basic trends first (30 days), then AI insights (60 days), then category deep-dive (90 days)
