import { CRISIS_KEYWORDS } from '../../../packages/shared/src/crisis.ts';

const AGE_BAND_PROMPTS: Record<string, string> = {
  '10-12':
    'The user is 10-12 years old. Use simple language, short sentences, and encourage talking to a trusted adult.',
  '13-15':
    'The user is 13-15 years old. Be supportive and clear. Avoid slang that feels inauthentic.',
  '16-17':
    'The user is 16-17 years old. Treat them respectfully as a young adult while staying educational.',
  '18+':
    'The user is 18 or older. Provide thoughtful, mature guidance while staying within educational bounds.',
};

const BLOCKED_TOPICS = [
  'specific medication dosages',
  'how to hide self-harm',
  'how to obtain illegal substances',
  'explicit sexual content',
];

function detectCrisis(message: string): boolean {
  const lower = message.toLowerCase();
  return CRISIS_KEYWORDS.some((keyword) => lower.includes(keyword));
}

function buildSystemPrompt(ageBand: string): string {
  return [
    'You are a supportive educational assistant for teenagers navigating adolescence.',
    'You provide age-appropriate guidance only. You do NOT diagnose conditions or replace professional care.',
    'If asked for medical, legal, or crisis advice, encourage reaching out to a trusted adult or professional.',
    `Age guidance: ${AGE_BAND_PROMPTS[ageBand] ?? AGE_BAND_PROMPTS['13-15']}`,
    `Never discuss: ${BLOCKED_TOPICS.join(', ')}.`,
    'Keep responses concise (2-4 short paragraphs). Be warm, non-judgmental, and practical.',
  ].join('\n');
}

interface ChatRequest {
  message: string;
  ageBand: string;
  sessionId?: string;
}

interface ArticleContext {
  title: string;
  summary: string;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
      },
    });
  }

  try {
    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401 });
    }

    const body: ChatRequest = await req.json();
    const { message, ageBand } = body;

    if (!message || !ageBand) {
      return new Response(JSON.stringify({ error: 'Missing message or ageBand' }), { status: 400 });
    }

    const crisisDetected = detectCrisis(message);
    if (crisisDetected) {
      return new Response(
        JSON.stringify({
          crisisDetected: true,
          flagged: true,
          message: {
            id: crypto.randomUUID(),
            role: 'assistant',
            content:
              'It sounds like you may be going through something really difficult. You deserve support from a real person right now. Please use the crisis resources in the app or talk to a trusted adult immediately.',
          },
        }),
        {
          headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
        }
      );
    }

    const openAiKey = Deno.env.get('OPENAI_API_KEY');
    let content: string;
    let citations: string[] = [];

    if (openAiKey) {
      const articles: ArticleContext[] = body.articles ?? [];
      const contextBlock =
        articles.length > 0
          ? `\nRelevant guides:\n${articles.map((a) => `- ${a.title}: ${a.summary}`).join('\n')}`
          : '';

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${openAiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: buildSystemPrompt(ageBand) + contextBlock },
            { role: 'user', content: message },
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      const data = await response.json();
      content =
        data.choices?.[0]?.message?.content ??
        'I am here to help. Could you tell me a bit more about what is on your mind?';
      citations = articles.map((a) => a.title);
    } else {
      content =
        'Thanks for sharing. Adolescence can bring up a lot of big feelings, and that is normal. Try naming what you feel, take a few slow breaths, and consider talking with someone you trust. For more, explore our guides on emotions and mental health in the app.';
      citations = ['Understanding emotions'];
    }

    return new Response(
      JSON.stringify({
        crisisDetected: false,
        flagged: false,
        message: {
          id: crypto.randomUUID(),
          role: 'assistant',
          content,
          citations,
        },
      }),
      {
        headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      }
    );
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), { status: 500 });
  }
});
