// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// 正式網域上線前請設定 SITE_URL；canonical、sitemap、JSON-LD 都依賴它。
const site = process.env.SITE_URL ?? 'https://www.idotcard.com';
// 版型版本：normal（預設）或 magazine。兩版共用資料與 SEO，只有版型不同，輸出到不同資料夾。
const variant = process.env.SITE_VARIANT === 'magazine' ? 'magazine' : 'normal';

export default defineConfig({
  site,
  output: 'static',
  outDir: variant === 'magazine' ? './dist-magazine' : './dist',
  vite: {
    define: {
      'import.meta.env.SITE_VARIANT': JSON.stringify(variant),
      'import.meta.env.DEMO_NOINDEX': JSON.stringify(process.env.DEMO_NOINDEX ?? ''),
      'import.meta.env.LABS_URL': JSON.stringify(process.env.LABS_URL ?? ''),
    },
  },
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  integrations: [mdx()],
  // 舊網址轉址（2026-12 架構重整：10 主題 → 8 回饋面向＋卡片主題頁）。
  // 靜態輸出會產生 meta refresh 轉址頁；正式主機另外在 public/_redirects 設 301。
  redirects: {
    '/topics/cashback': '/best/cashback-cards/',
    '/topics/miles-travel': '/topics/overseas/',
    '/topics/new-customer': '/cards/welcome-offers/',
    '/topics/no-annual-fee': '/cards/themes/no-annual-fee/',
    '/topics/students-young': '/cards/themes/students/',
    '/topics/premium': '/cards/themes/premium/',
    '/topics/basics': '/articles/',
    '/best/no-annual-fee-cards': '/cards/themes/no-annual-fee/',
    '/tools': '/match/',
    '/tools/rewards-calculator': '/match/',
  },
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
});
