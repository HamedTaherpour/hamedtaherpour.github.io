import raw from '../../site.config.yaml?raw';
import { parse } from 'yaml';
import { ui as uiDict } from '../i18n/ui';

export type Lang = 'en' | 'fa';

export interface NavLeaf {
  label: string;
  labelFa?: string | null;
  href: string;
  sub?: string;
  subFa?: string;
}

export interface NavItem extends NavLeaf {
  items?: NavLeaf[];
}

export interface FooterColumn {
  title: string;
  titleFa?: string;
  links: NavLeaf[];
}

const parsed = parse(raw) as Record<string, any>;

export const site = {
  name: parsed.site.name as string,
  nameFa: (parsed.site.nameFa as string) ?? parsed.site.name,
  tagline: (parsed.site.tagline as string) ?? '',
  taglineFa: (parsed.site.taglineFa as string) ?? parsed.site.tagline ?? '',
  description: (parsed.site.description as string) ?? '',
  descriptionFa: (parsed.site.descriptionFa as string) ?? parsed.site.description ?? '',
  homeIntro: (parsed.site.homeIntro as string) ?? parsed.site.description ?? '',
  homeIntroFa: (parsed.site.homeIntroFa as string) ?? parsed.site.descriptionFa ?? parsed.site.description ?? '',
  url: (import.meta.env.SITE || (parsed.site.url as string)).replace(/\/$/, ''),
  author: (parsed.site.author as string) ?? '',
  authorFa: (parsed.site.authorFa as string) ?? parsed.site.author ?? '',
  greeting: (parsed.site.greeting as string) ?? '',
  greetingFa: (parsed.site.greetingFa as string) ?? parsed.site.greeting ?? '',
  avatar: (parsed.site.avatar as string) ?? '',
  email: (parsed.site.email as string) ?? '',
  defaultLanguage: ((parsed.site.defaultLanguage as string) ?? 'en') as Lang,
  showLanguageSwitcher: parsed.site.showLanguageSwitcher !== false,
};

const asLeaf = (item: NavLeaf): NavLeaf => ({
  label: item.label,
  labelFa: item.labelFa ?? null,
  href: item.href,
  sub: item.sub,
  subFa: item.subFa,
});

/**
 * Nav entries may be written three ways:
 *   - { key: about, href: /about/ }        labels come from the UI dictionary
 *   - { name: { en: About, fa: درباره }, href: /about/ }   your own wording
 *   - { label: About, labelFa: درباره, href: /about/ }     the old explicit form
 * Keys win over names, names win over labels; anything missing falls back to
 * the key itself so a typo shows up instead of a blank link.
 */
const NAV_KEY_ALIAS: Record<string, string> = {
  posts: 'articles',
  writing: 'posts',
  nav: 'nav',
  mcp: 'mcp',
  friends: 'friends',
  docs: 'docs',
  about: 'about',
};

function rawLabel(item: any, lang: 'en' | 'fa'): string {
  const key = item?.key ? (NAV_KEY_ALIAS[item.key] ?? item.key) : null;
  if (key) {
    const dict = (lang === 'fa' ? uiDict.fa : uiDict.en) as unknown as Record<string, string>;
    if (dict[key]) return dict[key];
    if (dict[`nav_${key}`]) return dict[`nav_${key}`];
  }
  const name = item?.name;
  if (name && typeof name === 'object') {
    const v = name[lang] ?? name.fa ?? name.en;
    if (v) return String(v);
  }
  if (item?.label || item?.labelFa) {
    const base = lang === 'en' ? item.label : (item.labelFa ?? item.label);
    return String(base ?? '');
  }
  return String(item?.key ?? '');
}

export const nav: NavItem[] = ((parsed.nav ?? []) as NavItem[]).map((item) => ({
  ...asLeaf(item),
  ...(item.items ? { items: item.items.map(asLeaf) } : {}),
}));

export function navLabel(item: any, lang: 'en' | 'fa'): string {
  const out = rawLabel(item, lang);
  return out;
}

export const social = ((parsed.social ?? []) as { label: string; href: string; icon?: string }[]).map((item) => ({
  label: item.label,
  href: item.href,
  icon: item.icon ?? 'link',
}));

export const footerColumns: FooterColumn[] = ((parsed.footerColumns ?? []) as FooterColumn[]).map((col) => ({
  title: col.title,
  titleFa: col.titleFa ?? col.title,
  links: (col.links ?? []).map(asLeaf),
}));

export const theme = {
  defaultMode: ((parsed.theme?.defaultMode as string) ?? 'auto') as 'auto' | 'light' | 'dark',
  radius: (parsed.theme?.radius as string) ?? '12px',
};

export const footer = {
  note: (parsed.footer?.note as string) ?? '',
  noteFa: (parsed.footer?.noteFa as string) ?? parsed.footer?.note ?? '',
  // Free text shown after the copyright. `note` stays as a legacy alias.
  text: (parsed.footer?.text as string) ?? (parsed.footer?.note as string) ?? '',
  textFa: (parsed.footer?.textFa as string) ?? (parsed.footer?.noteFa as string) ?? parsed.footer?.text ?? '',
  // {year} and {name} are replaced; leave empty for "© {year} {copyrightName}".
  copyright: (parsed.footer?.copyright as string) ?? '',
  copyrightFa: (parsed.footer?.copyrightFa as string) ?? (parsed.footer?.copyright as string) ?? '',
  copyrightName: (parsed.footer?.copyrightName as string) ?? site.name,
  copyrightNameFa: (parsed.footer?.copyrightNameFa as string) ?? site.nameFa,
  authorUrl: (parsed.footer?.authorUrl as string) ?? '',
  authorLabel: (parsed.footer?.authorLabel as string) ?? '',
  credit: {
    show: parsed.footer?.credit?.show !== false,
    label: (parsed.footer?.credit?.label as string) ?? 'Powered by Inkfolio',
    labelFa:
      ((parsed.footer?.credit?.labelFa as string) ?? (parsed.footer?.credit?.label as string)) ||
      'ساخته‌شده با Inkfolio',
    href: (parsed.footer?.credit?.href as string) ?? '',
  },
  artLight: (parsed.footer?.artLight as string) ?? '',
  artDark: (parsed.footer?.artDark as string) ?? '',
};

export const analytics = {
  umami: {
    enabled: parsed.analytics?.umami?.enabled === true,
    scriptUrl: (parsed.analytics?.umami?.scriptUrl as string) ?? '',
    websiteId: (parsed.analytics?.umami?.websiteId as string) ?? '',
  },
};

export const seo = {
  titleTemplate: (parsed.seo?.titleTemplate as string) ?? '{title}',
  defaultDescription: (parsed.seo?.defaultDescription as string) ?? site.description,
  ogImage: (parsed.seo?.ogImage as string) ?? '',
  twitterHandle: (parsed.seo?.twitterHandle as string) ?? '',
  locale: (parsed.seo?.locale as string) ?? 'en_US',
  localeFa: (parsed.seo?.localeFa as string) ?? 'fa_IR',
  keywords: (parsed.seo?.keywords as string[]) ?? [],
  structuredData: parsed.seo?.structuredData !== false,
  robots: (parsed.seo?.robots as string) ?? 'index,follow',
};

export function titleFor(title: string, lang: Lang): string {
  const siteName = lang === 'fa' ? site.nameFa : site.name;
  if (!title || title === siteName) return siteName;
  return seo.titleTemplate.replace('{title}', title).replace('{site}', siteName);
}

export function pickLang<T>(value: { en: T; fa: T }, lang: Lang): T {
  return lang === 'fa' ? value.fa : value.en;
}

/** Prefix a path for the requested language: ('/posts/', 'fa') → '/fa/posts/' */
export function langPath(path: string, lang: Lang): string {
  if (lang === 'en') return path;
  const prefix = '/fa';
  return path === '/' ? `${prefix}/` : `${prefix}${path}`;
}

export interface McpSource {
  host: string;
  items?: number;
  desc: { en: string; fa: string };
}
export interface McpTool {
  name: string;
  args?: string;
  desc: { en: string; fa: string };
}

export const mcp = {
  enabled: process.env.MCP_ENABLED === 'true' || parsed.mcp?.enabled === true,
  endpoint: (parsed.mcp?.endpoint as string) ?? '',
  name: (parsed.mcp?.name as string) ?? `${site.name} MCP`,
  sources: ((parsed.mcp?.sources ?? []) as McpSource[]).map((src) => ({
    host: src.host,
    items: typeof src.items === 'number' ? src.items : undefined,
    desc: src.desc,
  })),
  tools: ((parsed.mcp?.tools ?? []) as McpTool[]).map((tool) => ({
    name: tool.name,
    args: tool.args ?? '',
    desc: tool.desc,
  })),
};

/** Site fields accept either a scalar or one value per language. */
export function siteText(field: 'name' | 'tagline' | 'description', lang: Lang): string {
  const raw: any = (site as any)[field] ?? (parsed.site as any)?.[field];
  const faRaw: any = (site as any)[`${field}Fa`] ?? (parsed.site as any)?.[`${field}Fa`];
  if (raw && typeof raw === 'object') {
    const picked = raw[lang] ?? raw.fa ?? raw.en;
    if (picked) return String(picked);
  }
  if (faRaw && lang !== 'en') return String(faRaw);
  return String(raw ?? '');
}

export const covers = {
  list: (parsed as any).covers?.list !== false,
  article: (parsed as any).covers?.article !== false,
};

export const icons = ((parsed as any).icons ?? { mode: 'fontawesome', iconfont: {} }) as {
  mode: 'fontawesome' | 'iconfont';
  iconfont?: { jsUrl?: string; prefix?: string };
};

/** Resolve a config string that may be plain or keyed by language. */
export function pickI18n(value: any, lang: Lang): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.fa ?? value.en ?? '';
}

export const about = ((parsed as any).about ?? {}) as {
  intro?: any;
  expertise?: { icon?: string; title?: any; text?: any }[];
  stack?: { icon?: string; label?: any; note?: any }[];
  journey?: { icon?: string; version?: string; when?: string; what?: any }[];
};
