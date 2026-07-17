import type { AgeBand, ContentArticle, LearningPath, UserRole } from '../../packages/shared/src/types';
import { filterByAgeBand } from '../../packages/shared/src/constants';
import {
  articles,
  conversationStarters,
  learningPaths,
  topicPillars,
} from './seed-content';

export function getArticles(filters?: {
  ageBand?: AgeBand;
  audience?: UserRole | 'both';
  topic?: string;
}): ContentArticle[] {
  let result = [...articles];
  if (filters?.ageBand) result = filterByAgeBand(result, filters.ageBand);
  if (filters?.audience) {
    result = result.filter(
      (a) => a.audience === filters.audience || a.audience === 'both'
    );
  }
  if (filters?.topic) result = result.filter((a) => a.topic === filters.topic);
  return result;
}

export function getArticleBySlug(slug: string): ContentArticle | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getLearningPaths(ageBand?: AgeBand): LearningPath[] {
  if (!ageBand) return learningPaths;
  return filterByAgeBand(learningPaths, ageBand);
}

export function getLearningPathById(id: string): LearningPath | undefined {
  return learningPaths.find((p) => p.id === id);
}

export function getConversationStarters(ageBand?: AgeBand) {
  if (!ageBand) return conversationStarters;
  return filterByAgeBand(conversationStarters, ageBand);
}

export function getTopicPillars() {
  return topicPillars;
}

export function searchArticles(query: string, ageBand?: AgeBand): ContentArticle[] {
  const q = query.toLowerCase();
  let result = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(q) ||
      a.summary.toLowerCase().includes(q) ||
      a.body.toLowerCase().includes(q)
  );
  if (ageBand) result = filterByAgeBand(result, ageBand);
  return result;
}

export * from './seed-content';
