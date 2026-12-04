/** magazine 版共用的資料整理 */
import { getEntries, getEntry, type CollectionEntry } from 'astro:content';
import { ARTICLE_TYPE_LABEL, readingMinutes } from './content';
import { url } from './urls';

/** 主題配色：封面漸層與分類標籤用 */
export const TOPIC_THEME: Record<string, [string, string]> = {
  'online-shopping': ['#db2777', '#4a0b28'],
  overseas: ['#0e7c86', '#06363b'],
  'dining-delivery': ['#ea580c', '#4a1a04'],
  'department-store': ['#9333ea', '#3b0764'],
  'mobile-pay': ['#7c3aed', '#2e1065'],
  supermarket: ['#059669', '#043a2b'],
  'transport-fuel': ['#0369a1', '#0b2a45'],
  'bills-subscriptions': ['#ca8a04', '#3f2a02'],
  column: ['#4f46e5', '#1e1b4b'],
};
export const topicTheme = (id: string) => TOPIC_THEME[id] ?? TOPIC_THEME.column;

export type PostCardData = {
  href: string;
  title: string;
  summary: string;
  topic: { id: string; name: string; href: string };
  label: string;
  date: Date;
  minutes: number;
  cards: CollectionEntry<'cards'>[];
  /** 文章涉及的銀行（篩選用） */
  banks: string[];
};

export async function toPostCard(a: CollectionEntry<'articles'>): Promise<PostCardData> {
  const topic = a.data.primaryTopic ? await getEntry('topics', a.data.primaryTopic.id) : undefined;
  const allCards = (await getEntries(a.data.cards)).filter(Boolean);
  const cards = allCards.slice(0, 3);
  const banks = [...new Set([...allCards.map((c) => c.data.bank.id), ...a.data.banks.map((b) => b.id)])];
  return {
    href: url.article(a.id),
    title: a.data.title,
    summary: a.data.summary,
    // 沒有面向的一般文章歸在「消費知識專欄」
    topic: topic ? { id: topic.id, name: topic.data.name, href: url.topic(topic.id) } : { id: 'column', name: '消費知識專欄', href: url.articles() },
    label: ARTICLE_TYPE_LABEL[a.data.type],
    date: a.data.updatedAt,
    minutes: readingMinutes(a.body),
    cards,
    banks,
  };
}
