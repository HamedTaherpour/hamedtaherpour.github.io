// Taxonomy covers and descriptions for the English and Persian mock posts.
export interface TermMeta {
  cover?: string;
  description?: string;
}

export const categoryMeta: Record<string, TermMeta> = {
  Setup: { cover: '/og/posts/en/getting-started.png', description: 'Install, wire analytics, publish the first post.' },
  پیکربندی: { cover: '/og/posts/en/getting-started.png', description: 'نصب، اتصال آمار و انتشار نخستین نوشته.' },
  Writing: { cover: '/og/posts/en/write-a-post.png', description: 'Frontmatter, drafts and publishing.' },
  نوشتن: { cover: '/og/posts/en/write-a-post.png', description: 'فراداده، پیش‌نویس و انتشار.' },
  Design: { cover: '/og/posts/en/customize-the-look.png', description: 'Colour, type and layout overrides.' },
  طراحی: { cover: '/og/posts/en/customize-the-look.png', description: 'رنگ‌ها، قلم‌ها و تنظیم چیدمان.' },
  Extend: { cover: '/og/posts/en/mcp-page.png', description: 'Extra pages, MCP and integrations.' },
  گسترش: { cover: '/og/posts/en/mcp-page.png', description: 'صفحه‌های بیشتر، MCP و اتصال سرویس‌ها.' },
};

export const tagMeta: Record<string, TermMeta> = {
  analytics: { cover: '/og/posts/en/analytics-and-seo.png' },
  configuration: { cover: '/og/posts/en/site-config.png' },
  deploy: { cover: '/og/posts/en/turn-off-the-banner.png' },
};

export const categoryAliases: Record<string, string[]> = {
  Setup: ['پیکربندی'],
  پیکربندی: ['Setup'],
  Writing: ['نوشتن'],
  نوشتن: ['Writing'],
  Design: ['طراحی'],
  طراحی: ['Design'],
  Extend: ['گسترش'],
  گسترش: ['Extend'],
};
