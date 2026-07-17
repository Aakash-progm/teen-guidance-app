import type {
  ContentArticle,
  ConversationStarter,
  LearningPath,
} from '../packages/shared/src/types';

export const articles: ContentArticle[] = [
  {
    id: 'article-emotions-basics',
    slug: 'what-are-emotions',
    title: 'What are emotions, really?',
    summary: 'Learn why feelings show up and why none of them make you "bad."',
    body: `Emotions are your brain's way of responding to what is happening inside and around you. They can feel huge, confusing, or embarrassing—but having them is normal.

Sometimes emotions arrive fast, before you have words for them. That does not mean something is wrong with you. It means your brain is doing its job.

You cannot control every feeling that shows up. You can learn to notice it, name it, and choose what to do next. That skill grows with practice, like a muscle.`,
    topic: 'mental-health',
    ageBands: ['10-12', '13-15', '16-17'],
    audience: 'teen',
    reviewedBy: 'Dr. Maya Chen',
    reviewedAt: '2026-07-01',
    readingMinutes: 2,
    isMentalHealth: true,
  },
  {
    id: 'article-friend-drift',
    slug: 'when-friendships-change',
    title: 'When friendships change',
    summary: 'Why friend groups shift in adolescence and how to handle it.',
    body: `Friendships often change during adolescence. Interests shift, people grow at different speeds, and that can hurt even when nobody meant to cause pain.

If a friendship is fading, it does not automatically mean you did something wrong. Sometimes people need different things at different times.

It helps to invest in friends who respect you, and to be honest—kindly—about what you need. New connections can form when you try activities that matter to you.`,
    topic: 'friendships',
    ageBands: ['13-15', '16-17'],
    audience: 'teen',
    reviewedBy: 'Jordan Rivera, LCSW',
    reviewedAt: '2026-07-01',
    readingMinutes: 3,
    isMentalHealth: false,
  },
  {
    id: 'article-parent-listen',
    slug: 'how-to-listen-without-fixing',
    title: 'How to listen without fixing',
    summary: 'What teens often need from parents is presence, not immediate solutions.',
    body: `When your teen shares something hard, your first instinct might be to solve the problem. Often, what they need first is to feel heard.

Try reflecting back what you heard: "That sounds really frustrating." Ask permission before offering advice: "Would you like ideas, or do you just need me to listen?"

Small moments of listening build trust over time. That trust makes hard conversations easier later.`,
    topic: 'family-conflict',
    ageBands: ['13-15', '16-17', '18+'],
    audience: 'parent',
    reviewedBy: 'Dr. Maya Chen',
    reviewedAt: '2026-07-01',
    readingMinutes: 3,
    isMentalHealth: false,
  },
  {
    id: 'article-digital-boundaries',
    slug: 'healthy-digital-boundaries',
    title: 'Healthy digital boundaries',
    summary: 'Practical ways to protect your time, mood, and privacy online.',
    body: `Your phone connects you to friends, ideas, and entertainment—but it can also drain your energy or stir up comparison.

Try small experiments: mute notifications for one hour, leave your phone outside your room at night, or unfollow accounts that make you feel worse.

Boundaries are not about being perfect. They are about choosing what supports your well-being.`,
    topic: 'digital-safety',
    ageBands: ['13-15', '16-17'],
    audience: 'teen',
    reviewedBy: 'Jordan Rivera, LCSW',
    reviewedAt: '2026-07-01',
    readingMinutes: 2,
    isMentalHealth: false,
  },
  {
    id: 'article-stress-school',
    slug: 'managing-school-stress',
    title: 'Managing school stress',
    summary: 'Break big pressures into steps you can actually take.',
    body: `School stress often comes from feeling behind, overwhelmed, or afraid of disappointing people.

Start by listing what is due and what actually matters most. Ask for help early—from a teacher, counselor, or parent—before things pile up.

Your worth is not your grades. Doing your best looks different on hard days, and that is okay.`,
    topic: 'school-stress',
    ageBands: ['13-15', '16-17'],
    audience: 'teen',
    reviewedBy: 'Dr. Maya Chen',
    reviewedAt: '2026-07-01',
    readingMinutes: 3,
    isMentalHealth: true,
  },
];

export const learningPaths: LearningPath[] = [
  {
    id: 'path-understanding-emotions',
    slug: 'understanding-emotions',
    title: 'Understanding emotions',
    description: 'A guided path to notice, name, and respond to your feelings with care.',
    topic: 'mental-health',
    ageBands: ['10-12', '13-15', '16-17'],
    reviewedBy: 'Dr. Maya Chen',
    reviewedAt: '2026-07-01',
    steps: [
      {
        id: 'step-1',
        order: 1,
        title: 'Feelings are signals',
        body: `Emotions are messages—not punishments. Anger might mean a boundary was crossed. Sadness might mean you lost something important. Anxiety might mean you care about an outcome.

You do not have to like a feeling to learn from it.`,
        reflectionPrompt: 'What feeling has shown up most for you this week?',
        readingMinutes: 2,
      },
      {
        id: 'step-2',
        order: 2,
        title: 'Name it to tame it',
        body: `Putting a name to a feeling can make it less overwhelming. Instead of "I feel bad," try "I feel left out" or "I feel nervous about tomorrow."

Naming does not fix everything, but it creates a little space between you and the feeling.`,
        reflectionPrompt: 'Can you name one feeling you had today, without judging it?',
        readingMinutes: 2,
      },
      {
        id: 'step-3',
        order: 3,
        title: 'Your body keeps score',
        body: `Emotions show up in your body: tight chest, stomach knots, restless legs, clenched jaw.

When you notice body signals early, you have more choices about what to do next—walk, breathe, write, or talk to someone.`,
        reflectionPrompt: 'Where do you usually feel stress or sadness in your body?',
        readingMinutes: 2,
      },
      {
        id: 'step-4',
        order: 4,
        title: 'Pause before reacting',
        body: `Strong feelings can push you to react fast—snap at someone, shut down, or scroll endlessly.

A short pause helps: count to five, sip water, or step outside. You are allowed to respond later, when you are steadier.`,
        reflectionPrompt: 'What is one small pause that works for you?',
        readingMinutes: 2,
      },
      {
        id: 'step-5',
        order: 5,
        title: 'Reach out on purpose',
        body: `You do not have to handle everything alone. A friend, sibling, counselor, or parent can help you carry a hard day.

Asking for support is a skill. Start with one sentence: "I am struggling with something—can I talk?"`,
        reflectionPrompt: 'Who is one person you could reach out to if you needed support?',
        readingMinutes: 2,
      },
      {
        id: 'step-6',
        order: 6,
        title: 'Practice self-compassion',
        body: `You will not handle every emotion perfectly. Some days you will cope well; other days you will not. That is human.

Talk to yourself the way you would talk to a friend who is hurting. You deserve that kindness too.`,
        reflectionPrompt: 'What is one kind thing you can say to yourself today?',
        readingMinutes: 2,
      },
    ],
  },
];

export const conversationStarters: ConversationStarter[] = [
  {
    id: 'starter-emotions',
    topic: 'mental-health',
    prompt: 'What has been the hardest part of your week—not to fix, just to understand?',
    ageBands: ['13-15', '16-17'],
  },
  {
    id: 'starter-friends',
    topic: 'friendships',
    prompt: 'Has anything shifted in your friendships lately that you want to talk about?',
    ageBands: ['13-15', '16-17'],
  },
  {
    id: 'starter-school',
    topic: 'school-stress',
    prompt: 'Is there anything about school that feels heavier than usual right now?',
    ageBands: ['13-15', '16-17', '18+'],
  },
];

export const topicPillars = [
  { id: 'mental-health', title: 'Mental health', description: 'Emotions, stress, and getting support.' },
  { id: 'body-changes', title: 'Body changes', description: 'Puberty, health, and body image.' },
  { id: 'friendships', title: 'Friendships', description: 'Belonging, conflict, and change.' },
  { id: 'school-stress', title: 'School stress', description: 'Pressure, grades, and balance.' },
  { id: 'identity', title: 'Identity', description: 'Who you are and who you are becoming.' },
  { id: 'family-conflict', title: 'Family conflict', description: 'Communication and boundaries at home.' },
  { id: 'digital-safety', title: 'Digital safety', description: 'Online life, privacy, and balance.' },
  { id: 'substances', title: 'Substances', description: 'Peer pressure and making safe choices.' },
  { id: 'consent-relationships', title: 'Consent & relationships', description: 'Respect, boundaries, and healthy connections.' },
  { id: 'future-planning', title: 'Future planning', description: 'Goals, decisions, and next steps.' },
];
