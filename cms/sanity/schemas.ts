/**
 * Sanity CMS schema definitions.
 * Deploy with: npx sanity init && sanity schema deploy
 * These mirror the content model used by the mobile app.
 */

export const articleSchema = {
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    { name: 'title', type: 'string', validation: (Rule: { required: () => unknown }) => Rule.required() },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'summary', type: 'text' },
    { name: 'body', type: 'text' },
    { name: 'topic', type: 'string' },
    { name: 'ageBands', type: 'array', of: [{ type: 'string' }] },
    { name: 'audience', type: 'string', options: { list: ['teen', 'parent', 'both'] } },
    { name: 'reviewedBy', type: 'string' },
    { name: 'reviewedAt', type: 'date' },
    { name: 'readingMinutes', type: 'number' },
    { name: 'isMentalHealth', type: 'boolean' },
  ],
};

export const learningPathSchema = {
  name: 'learningPath',
  title: 'Learning Path',
  type: 'document',
  fields: [
    { name: 'title', type: 'string' },
    { name: 'slug', type: 'slug', options: { source: 'title' } },
    { name: 'description', type: 'text' },
    { name: 'topic', type: 'string' },
    { name: 'ageBands', type: 'array', of: [{ type: 'string' }] },
    { name: 'reviewedBy', type: 'string' },
    { name: 'reviewedAt', type: 'date' },
    {
      name: 'steps',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', type: 'string' },
            { name: 'body', type: 'text' },
            { name: 'reflectionPrompt', type: 'string' },
            { name: 'readingMinutes', type: 'number' },
          ],
        },
      ],
    },
  ],
};

export const conversationStarterSchema = {
  name: 'conversationStarter',
  title: 'Conversation Starter',
  type: 'document',
  fields: [
    { name: 'topic', type: 'string' },
    { name: 'prompt', type: 'text' },
    { name: 'ageBands', type: 'array', of: [{ type: 'string' }] },
  ],
};
