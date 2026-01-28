// supabase/functions/generate-recurring-tasks/index.ts
// Edge Function to generate recurring task instances
// Called daily via pg_cron or manually via API

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import { RRule } from 'https://esm.sh/rrule@2.8.1';

// CORS headers for Edge Functions
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Types
interface RecurringPattern {
  rrule: string;
  dtstart: string;
  until: string | null;
  timezone: string;
  generate_ahead_days: number;
}

interface Task {
  id: string;
  title: string;
  description: string | null;
  household_id: string;
  created_by: string | null;
  assigned_to: string | null;
  priority: string;
  category: string;
  status: string;
  due_date: string | null;
  is_recurring: boolean;
  recurring_pattern: RecurringPattern | null;
  parent_task_id: string | null;
}

// Utility: Format date for RRULE DTSTART
function formatRRuleDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

// Utility: Generate occurrences from a recurring pattern
function generateOccurrences(
  pattern: RecurringPattern,
  startDate: Date,
  endDate: Date
): Date[] {
  const { rrule: rruleString, dtstart } = pattern;

  try {
    const dtstartDate = new Date(dtstart);
    if (isNaN(dtstartDate.getTime())) {
      console.error('Invalid dtstart in pattern:', dtstart);
      return [];
    }

    // Reconstruct the RRule with dtstart
    const rule = RRule.fromString(
      `DTSTART:${formatRRuleDate(dtstartDate)}\nRRULE:${rruleString}`
    );

    // Generate occurrences in the range
    return rule.between(startDate, endDate, true);
  } catch (error) {
    console.error('Error generating occurrences:', error);
    return [];
  }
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
    const generateAheadDays = body.generate_ahead_days || 7;
    const householdId = body.household_id; // Optional: limit to specific household

    console.log(
      `Generating recurring instances for ${householdId || 'all households'}, ` +
      `${generateAheadDays} days ahead`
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

    // Fetch all active recurring templates
    let query = supabase
      .from('tasks')
      .select('*')
      .eq('is_recurring', true)
      .is('parent_task_id', null)
      .eq('status', 'pending');

    if (householdId) {
      query = query.eq('household_id', householdId);
    }

    const { data: templates, error: fetchError } = await query;

    if (fetchError) {
      throw new Error(`Failed to fetch templates: ${fetchError.message}`);
    }

    if (!templates || templates.length === 0) {
      return new Response(
        JSON.stringify({
          success: true,
          message: 'No active recurring templates found',
          created: 0,
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log(`Found ${templates.length} recurring templates`);

    const now = new Date();
    let totalCreated = 0;
    const errors: string[] = [];

    // Process each template
    for (const template of templates as Task[]) {
      try {
        if (!template.recurring_pattern) {
          console.warn(`Template ${template.id} has no recurring_pattern, skipping`);
          continue;
        }

        const pattern = template.recurring_pattern;
        const daysAhead = pattern.generate_ahead_days || generateAheadDays;
        const endDate = new Date(now.getTime() + daysAhead * 24 * 60 * 60 * 1000);

        // Fetch existing instances for this template
        const { data: existingInstances } = await supabase
          .from('tasks')
          .select('due_date')
          .eq('parent_task_id', template.id);

        // Fetch exceptions for this template
        const { data: exceptions } = await supabase
          .from('recurring_exceptions')
          .select('exception_date')
          .eq('parent_task_id', template.id);

        const existingDates = new Set(
          (existingInstances || []).map((t: { due_date: string }) => t.due_date)
        );
        const exceptionDates = new Set(
          (exceptions || []).map((e: { exception_date: string }) => e.exception_date)
        );

        // Generate occurrences
        const occurrences = generateOccurrences(pattern, now, endDate);

        console.log(
          `Template ${template.id}: ${occurrences.length} occurrences, ` +
          `${existingDates.size} existing, ${exceptionDates.size} exceptions`
        );

        // Filter out existing and excepted dates
        const newOccurrences = occurrences.filter((date) => {
          const dateStr = date.toISOString();
          return !existingDates.has(dateStr) && !exceptionDates.has(dateStr);
        });

        if (newOccurrences.length === 0) {
          console.log(`Template ${template.id}: No new instances to create`);
          continue;
        }

        // Create instance tasks
        const instances = newOccurrences.map((date) => ({
          title: template.title,
          description: template.description,
          household_id: template.household_id,
          created_by: template.created_by,
          assigned_to: template.assigned_to,
          priority: template.priority,
          category: template.category,
          status: 'pending',
          due_date: date.toISOString(),
          parent_task_id: template.id,
          is_recurring: false,
          recurring_pattern: null,
        }));

        const { error: insertError } = await supabase
          .from('tasks')
          .insert(instances);

        if (insertError) {
          errors.push(`Template ${template.id}: ${insertError.message}`);
          console.error(`Error inserting instances for ${template.id}:`, insertError);
        } else {
          totalCreated += instances.length;
          console.log(`Template ${template.id}: Created ${instances.length} instances`);
        }
      } catch (templateError) {
        errors.push(`Template ${template.id}: ${templateError}`);
        console.error(`Error processing template ${template.id}:`, templateError);
      }
    }

    // Return summary
    return new Response(
      JSON.stringify({
        success: errors.length === 0,
        message: `Generated ${totalCreated} instances from ${templates.length} templates`,
        created: totalCreated,
        templates_processed: templates.length,
        errors: errors.length > 0 ? errors : undefined,
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Edge function error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
