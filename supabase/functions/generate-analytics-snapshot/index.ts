// supabase/functions/generate-analytics-snapshot/index.ts
// Edge Function to compute analytics and generate AI insights
// Called daily via pg_cron or manually via API
// Phase 9: Insights & Analytics Dashboard

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import OpenAI from 'https://esm.sh/openai@4';

// CORS headers for Edge Functions
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Types
interface TaskData {
  id: string;
  household_id: string;
  assigned_to: string | null;
  created_by: string | null;
  status: string;
  category: string;
  priority: string;
  created_at: string;
  completed_at: string | null;
}

interface HouseholdMember {
  id: string;
  household_id: string;
  full_name: string | null;
}

interface Metrics {
  total_completed: number;
  my_completed: number;
  partner_completed: number;
  total_created: number;
  completion_velocity: number;
  balance_percentage: number;
  streak_days: number;
  avg_completion_time_hours: number | null;
}

interface CategoryBreakdownItem {
  completed: number;
  avg_time_hours: number;
  my_share: number;
  partner_share: number;
}

interface Trends {
  velocity_change: number;
  balance_shift: number;
  week_over_week: number;
}

interface AIPattern {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
  confidence: number;
}

interface AIRecommendation {
  action: string;
  reason: string;
  impact: 'low' | 'medium' | 'high';
  ease: 'easy' | 'medium' | 'hard';
}

interface AIInsights {
  patterns: AIPattern[];
  recommendations: AIRecommendation[];
  burnout_risk: number;
  overall_health: 'excellent' | 'good' | 'fair' | 'needs_attention';
}

// Utility: Compute metrics from task data
function computeMetrics(
  tasks: TaskData[],
  userId: string,
  daysBack: number = 30
): { metrics: Metrics; categoryBreakdown: Record<string, CategoryBreakdownItem>; trends: Trends } {
  const now = new Date();
  const startDate = new Date(now.getTime() - daysBack * 24 * 60 * 60 * 1000);

  // Filter completed tasks in the time range
  const completedTasks = tasks.filter(t =>
    t.status === 'completed' &&
    t.completed_at &&
    new Date(t.completed_at) >= startDate
  );

  // Calculate completion counts
  const myCompleted = completedTasks.filter(t => t.assigned_to === userId).length;
  const partnerCompleted = completedTasks.filter(t =>
    t.assigned_to !== null && t.assigned_to !== userId
  ).length;
  const totalCompleted = myCompleted + partnerCompleted;

  // Calculate balance (handle division by zero)
  // 50 = perfect balance, 0 = all partner, 100 = all user
  const balancePercentage = totalCompleted > 0
    ? Math.round((myCompleted / totalCompleted) * 100)
    : 50;

  // Calculate completion velocity (tasks per day)
  const completionVelocity = Math.round((totalCompleted / daysBack) * 100) / 100;

  // Calculate average completion time
  let totalTime = 0;
  let timeCount = 0;
  completedTasks.forEach(task => {
    if (task.completed_at && task.created_at) {
      const hours = (new Date(task.completed_at).getTime() - new Date(task.created_at).getTime()) / (1000 * 60 * 60);
      // Exclude outliers: negative times or tasks taking more than a week
      if (hours > 0 && hours < 168) {
        totalTime += hours;
        timeCount++;
      }
    }
  });

  // Category breakdown
  const categories = ['logistics', 'sustenance', 'facilities', 'finance', 'other'];
  const categoryBreakdown: Record<string, CategoryBreakdownItem> = {};

  categories.forEach(cat => {
    const catTasks = completedTasks.filter(t => t.category === cat);
    const myCat = catTasks.filter(t => t.assigned_to === userId).length;
    const total = catTasks.length;

    // Calculate average time for this category
    let catTime = 0;
    let catTimeCount = 0;
    catTasks.forEach(task => {
      if (task.completed_at && task.created_at) {
        const hours = (new Date(task.completed_at).getTime() - new Date(task.created_at).getTime()) / (1000 * 60 * 60);
        if (hours > 0 && hours < 168) {
          catTime += hours;
          catTimeCount++;
        }
      }
    });

    categoryBreakdown[cat] = {
      completed: total,
      avg_time_hours: catTimeCount > 0 ? Math.round((catTime / catTimeCount) * 10) / 10 : 0,
      my_share: total > 0 ? Math.round((myCat / total) * 100) / 100 : 0.5,
      partner_share: total > 0 ? Math.round(((total - myCat) / total) * 100) / 100 : 0.5,
    };
  });

  // Count tasks created in the period
  const tasksCreated = tasks.filter(t => new Date(t.created_at) >= startDate).length;

  return {
    metrics: {
      total_completed: totalCompleted,
      my_completed: myCompleted,
      partner_completed: partnerCompleted,
      total_created: tasksCreated,
      completion_velocity: completionVelocity,
      balance_percentage: balancePercentage,
      streak_days: 0, // Would require day-by-day analysis
      avg_completion_time_hours: timeCount > 0 ? Math.round(totalTime / timeCount) : null,
    },
    categoryBreakdown,
    trends: {
      velocity_change: 0, // Requires previous snapshot comparison
      balance_shift: 0,
      week_over_week: 0,
    },
  };
}

// Utility: Generate AI insights using GPT-4o
async function generateAIInsights(
  metrics: Metrics,
  categoryBreakdown: Record<string, CategoryBreakdownItem>,
  userName: string,
  partnerName: string
): Promise<AIInsights> {
  const openaiKey = Deno.env.get('OPENAI_API_KEY');

  // Graceful fallback if no API key
  if (!openaiKey) {
    console.warn('OPENAI_API_KEY not set, returning computed fallback insights');
    return generateFallbackInsights(metrics);
  }

  const openai = new OpenAI({ apiKey: openaiKey });

  // Build category summary for prompt
  const categorySummary = Object.entries(categoryBreakdown)
    .filter(([_, data]) => data.completed > 0)
    .map(([cat, data]) =>
      `- ${cat}: ${data.completed} completed, ${Math.round(data.my_share * 100)}% ${userName} / ${Math.round(data.partner_share * 100)}% ${partnerName}`
    )
    .join('\n');

  // HOO No-Nag Principle: Use neutral, supportive language
  const prompt = `You are Ollie, a friendly AI household operations analyst for HOO app.
Analyze this household's task data and provide supportive, actionable insights.

CRITICAL RULES (HOO No-Nag Principle):
- NEVER blame either partner or use accusatory language
- Use neutral, supportive language like "The household has been busy" not "Partner isn't doing their share"
- Frame imbalances as opportunities, not problems
- Celebrate what's working well
- Focus on systems and processes, not individuals

FACTS (pre-computed, do not recalculate):
- ${userName} completed: ${metrics.my_completed} tasks
- ${partnerName} completed: ${metrics.partner_completed} tasks
- Total completed: ${metrics.total_completed} tasks
- Balance: ${metrics.balance_percentage}% ${userName} / ${100 - metrics.balance_percentage}% ${partnerName}
- Completion velocity: ${metrics.completion_velocity} tasks/day
- Average completion time: ${metrics.avg_completion_time_hours !== null ? metrics.avg_completion_time_hours + ' hours' : 'Not enough data'}

Category breakdown:
${categorySummary || 'No category data available'}

Provide JSON output with:
1. patterns: Up to 3 patterns you observe (workload distribution, category preferences, velocity trends)
2. recommendations: Up to 2 actionable, supportive recommendations
3. burnout_risk: 0.0-1.0 based on workload imbalance and velocity (higher = more risk)
4. overall_health: 'excellent', 'good', 'fair', or 'needs_attention'

Return ONLY valid JSON in this exact format:
{
  "patterns": [
    {"type": "string", "severity": "low|medium|high", "description": "string", "confidence": 0.0-1.0}
  ],
  "recommendations": [
    {"action": "string", "reason": "string", "impact": "low|medium|high", "ease": "easy|medium|hard"}
  ],
  "burnout_risk": 0.0-1.0,
  "overall_health": "excellent|good|fair|needs_attention"
}`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      response_format: { type: 'json_object' },
      max_tokens: 1000,
      temperature: 0.7,
    });

    const content = response.choices[0]?.message?.content;
    if (content) {
      const parsed = JSON.parse(content);
      // Validate structure
      return {
        patterns: Array.isArray(parsed.patterns) ? parsed.patterns.slice(0, 3) : [],
        recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations.slice(0, 2) : [],
        burnout_risk: typeof parsed.burnout_risk === 'number' ? parsed.burnout_risk : 0,
        overall_health: ['excellent', 'good', 'fair', 'needs_attention'].includes(parsed.overall_health)
          ? parsed.overall_health
          : 'good',
      };
    }
  } catch (error) {
    console.error('OpenAI API error:', error);
  }

  // Fallback on any error
  return generateFallbackInsights(metrics);
}

// Utility: Generate fallback insights without AI
function generateFallbackInsights(metrics: Metrics): AIInsights {
  const patterns: AIPattern[] = [];
  const recommendations: AIRecommendation[] = [];

  // Calculate burnout risk based on imbalance
  const imbalance = Math.abs(metrics.balance_percentage - 50);
  const burnoutRisk = Math.min(imbalance / 100, 1);

  // Determine overall health
  let overallHealth: 'excellent' | 'good' | 'fair' | 'needs_attention' = 'good';
  if (imbalance <= 10 && metrics.completion_velocity > 0) {
    overallHealth = 'excellent';
  } else if (imbalance <= 25) {
    overallHealth = 'good';
  } else if (imbalance <= 40) {
    overallHealth = 'fair';
  } else {
    overallHealth = 'needs_attention';
  }

  // Add balance pattern if notable
  if (imbalance > 20) {
    patterns.push({
      type: 'imbalance_trend',
      severity: imbalance > 35 ? 'medium' : 'low',
      description: 'Task completion shows an opportunity for better balance between partners.',
      confidence: 0.7,
    });
  }

  // Add velocity pattern
  if (metrics.completion_velocity > 0) {
    patterns.push({
      type: 'completion_pattern',
      severity: 'low',
      description: `Household is completing about ${metrics.completion_velocity} tasks per day on average.`,
      confidence: 0.9,
    });
  }

  // Add generic recommendation
  recommendations.push({
    action: 'Review task distribution during your next check-in',
    reason: 'Regular check-ins help ensure both partners feel supported.',
    impact: 'medium',
    ease: 'easy',
  });

  return {
    patterns,
    recommendations,
    burnout_risk: burnoutRisk,
    overall_health: overallHealth,
  };
}

// Main handler
Deno.serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    // Get request body
    const body = await req.json().catch(() => ({}));
    const householdId = body.household_id; // Optional: specific household
    const forceRefresh = body.force_refresh || false;
    const snapshotType = body.snapshot_type || 'daily';

    console.log(
      `Generating analytics snapshot for ${householdId || 'all households'}, ` +
      `type: ${snapshotType}, force: ${forceRefresh}`
    );

    // Create Supabase client with service role key for full access
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;

    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    // Get today's date in ISO format
    const today = new Date().toISOString().split('T')[0];

    // Get households to process
    let householdQuery = supabase.from('households').select('id');
    if (householdId) {
      householdQuery = householdQuery.eq('id', householdId);
    }
    const { data: households, error: householdError } = await householdQuery;

    if (householdError) {
      throw new Error(`Failed to fetch households: ${householdError.message}`);
    }

    if (!households || households.length === 0) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'No households found',
          processed: 0,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Found ${households.length} households to process`);

    let processed = 0;
    let skipped = 0;
    const errors: string[] = [];

    // Process each household
    for (const household of households) {
      try {
        // Check if snapshot already exists for today (unless force refresh)
        if (!forceRefresh) {
          const { data: existing } = await supabase
            .from('analytics_snapshots')
            .select('id')
            .eq('household_id', household.id)
            .eq('snapshot_date', today)
            .eq('snapshot_type', snapshotType)
            .single();

          if (existing) {
            console.log(`Snapshot already exists for household ${household.id}, skipping`);
            skipped++;
            continue;
          }
        }

        // Fetch all tasks for household
        const { data: tasks, error: tasksError } = await supabase
          .from('tasks')
          .select('id, household_id, assigned_to, created_by, status, category, priority, created_at, completed_at')
          .eq('household_id', household.id)
          .is('parent_task_id', null) // Exclude recurring instances for cleaner metrics
          .or('is_recurring.eq.false,is_recurring.is.null'); // Only non-recurring tasks

        if (tasksError) {
          errors.push(`Household ${household.id}: Failed to fetch tasks - ${tasksError.message}`);
          continue;
        }

        // Also fetch completed recurring instances (they count for completion metrics)
        const { data: instanceTasks } = await supabase
          .from('tasks')
          .select('id, household_id, assigned_to, created_by, status, category, priority, created_at, completed_at')
          .eq('household_id', household.id)
          .eq('status', 'completed')
          .not('parent_task_id', 'is', null);

        // Combine regular tasks and completed recurring instances
        const allTasks = [...(tasks || []), ...(instanceTasks || [])];

        // Fetch household members
        const { data: members, error: membersError } = await supabase
          .from('profiles')
          .select('id, household_id, full_name')
          .eq('household_id', household.id);

        if (membersError || !members || members.length === 0) {
          console.log(`Household ${household.id}: No members found, skipping`);
          continue;
        }

        // Determine primary user and partner
        const userId = members[0].id;
        const userName = members[0].full_name?.split(' ')[0] || 'You';
        const partnerName = members.length > 1
          ? members[1].full_name?.split(' ')[0] || 'Partner'
          : 'Partner';

        // Compute metrics
        const { metrics, categoryBreakdown, trends } = computeMetrics(
          allTasks as TaskData[],
          userId
        );

        // Generate AI insights
        const aiInsights = await generateAIInsights(
          metrics,
          categoryBreakdown,
          userName,
          partnerName
        );

        // Upsert snapshot (conflict handling via unique constraint)
        const { error: upsertError } = await supabase
          .from('analytics_snapshots')
          .upsert(
            {
              household_id: household.id,
              snapshot_date: today,
              snapshot_type: snapshotType,
              metrics,
              category_breakdown: categoryBreakdown,
              trends,
              ai_insights: aiInsights,
            },
            {
              onConflict: 'household_id,snapshot_date,snapshot_type',
            }
          );

        if (upsertError) {
          errors.push(`Household ${household.id}: ${upsertError.message}`);
          console.error(`Error upserting snapshot for ${household.id}:`, upsertError);
        } else {
          processed++;
          console.log(`Household ${household.id}: Analytics snapshot created successfully`);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : String(err);
        errors.push(`Household ${household.id}: ${errorMessage}`);
        console.error(`Error processing household ${household.id}:`, err);
      }
    }

    // Return summary
    return new Response(
      JSON.stringify({
        success: errors.length === 0,
        message: `Processed ${processed}/${households.length} households (${skipped} skipped)`,
        processed,
        skipped,
        total_households: households.length,
        errors: errors.length > 0 ? errors : undefined,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Edge function error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: errorMessage,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
