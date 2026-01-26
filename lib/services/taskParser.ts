import { openai, isOpenAIConfigured } from '../openai';
import { TaskPriority, TaskCategory } from '../types/database.types';

export interface ParsedTask {
  title: string;
  description: string | null;
  due_date: string | null; // ISO date string
  priority: TaskPriority;
  category: TaskCategory;
}

export interface TaskParseResult {
  task: ParsedTask | null;
  error: string | null;
}

const SYSTEM_PROMPT = `You are a task parser for a household management app used by Indian couples.
Parse the user's spoken input into a structured task.

Extract the following fields:
1. title: A clear, concise task title (required)
2. description: Additional details if mentioned (optional, null if not present)
3. due_date: When the task should be done (optional, null if not mentioned)
4. priority: low, medium, high, or urgent (default: medium)
5. category: logistics (travel/transport), sustenance (food/groceries), facilities (home maintenance), finance (money/bills), or other

For due_date:
- Convert relative dates to ISO format (YYYY-MM-DD)
- "today" = current date
- "tomorrow" = next day
- "next week" = 7 days from now
- "next Monday" = the coming Monday
- If time is mentioned, include it (YYYY-MM-DDTHH:MM:SS)
- If no date mentioned, return null

For priority:
- "urgent", "ASAP", "immediately" → urgent
- "important", "high priority" → high
- "when you can", "low priority" → low
- Default to medium if not specified

For category:
- Groceries, food, cooking, meals → sustenance
- Bills, payments, money, banking → finance
- Cleaning, repairs, maintenance, plumbing → facilities
- Travel, pickup, drop, driving, transport → logistics
- Everything else → other

Respond ONLY with valid JSON in this exact format:
{
  "title": "string",
  "description": "string or null",
  "due_date": "ISO date string or null",
  "priority": "low|medium|high|urgent",
  "category": "logistics|sustenance|facilities|finance|other"
}`;

/**
 * Parse transcribed text into structured task fields using GPT
 */
export async function parseTaskFromText(text: string): Promise<TaskParseResult> {
  if (!isOpenAIConfigured()) {
    return {
      task: null,
      error: 'OpenAI API key not configured',
    };
  }

  if (!text.trim()) {
    return {
      task: null,
      error: 'No text to parse',
    };
  }

  try {
    // Get current date for context
    const today = new Date();
    const dateContext = `Today is ${today.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })}.`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Fast and cost-effective
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: `${dateContext}\n\nParse this into a task: "${text}"` },
      ],
      temperature: 0.1, // Low temperature for consistent parsing
      max_tokens: 500,
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      return {
        task: null,
        error: 'No response from AI',
      };
    }

    // Parse JSON response
    const parsed = JSON.parse(content);

    // Validate required fields
    if (!parsed.title || typeof parsed.title !== 'string') {
      return {
        task: null,
        error: 'Could not extract task title',
      };
    }

    // Validate and normalize fields
    const task: ParsedTask = {
      title: parsed.title.trim(),
      description: parsed.description?.trim() || null,
      due_date: validateDate(parsed.due_date),
      priority: validatePriority(parsed.priority),
      category: validateCategory(parsed.category),
    };

    return { task, error: null };
  } catch (err) {
    console.error('Task parsing error:', err);

    // Handle JSON parse errors
    if (err instanceof SyntaxError) {
      return {
        task: null,
        error: 'Failed to parse AI response',
      };
    }

    return {
      task: null,
      error: err instanceof Error ? err.message : 'Failed to parse task',
    };
  }
}

function validateDate(date: any): string | null {
  if (!date || typeof date !== 'string') return null;

  try {
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) return null;
    return parsed.toISOString();
  } catch {
    return null;
  }
}

function validatePriority(priority: any): TaskPriority {
  const valid: TaskPriority[] = ['low', 'medium', 'high', 'urgent'];
  if (valid.includes(priority)) return priority;
  return 'medium';
}

function validateCategory(category: any): TaskCategory {
  const valid: TaskCategory[] = ['logistics', 'sustenance', 'facilities', 'finance', 'other'];
  if (valid.includes(category)) return category;
  return 'other';
}

/**
 * Convenience function to parse voice input end-to-end
 * Combines transcription + parsing (use when you have transcribed text)
 */
export async function parseVoiceTask(transcribedText: string): Promise<TaskParseResult> {
  return parseTaskFromText(transcribedText);
}
