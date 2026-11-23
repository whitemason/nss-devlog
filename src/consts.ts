import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE_TITLE = 'NSS 개발 노트';
export const SITE_DESCRIPTION = '간호 근무표 자동 작성 도구 NSS를 만드는 과정을 매일 기록해요.';

/** base(astro.config.mjs)를 붙인 사이트 안 주소 */
export function url(path = '') {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}

export function postUrl(post: CollectionEntry<'blog'>) {
  return url(`blog/${post.id}.html`);
}

export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || b.id.localeCompare(a.id));
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short', timeZone: 'Asia/Seoul' }).format(date);
}

export function isoDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

/** 한국어 기준 1분에 500자. 코드 블록은 세지 않아요 */
export function readingMinutes(body = '') {
  const prose = body.replace(/^(```|~~~)[^\n]*\n[\s\S]*?^\1[^\n]*$/gm, '');
  return Math.max(1, Math.round(prose.replace(/\s+/g, '').length / 500));
}
