// @ts-check
import { defineConfig } from 'astro/config';

// 주소는 배포 워크플로가 GitHub Pages 설정에서 받아 넘겨요(actions/configure-pages).
//   사용자 지정 도메인이 켜져 있으면 https://nss-dev.whitemason.club + '/'
//   아니면 https://whitemason.github.io + '/nss-devlog'
// 로컬에서는 기본값(사용자 지정 도메인)을 써요.
const site = process.env.SITE_ORIGIN || 'https://nss-dev.whitemason.club';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  build: { format: 'preserve' },
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
