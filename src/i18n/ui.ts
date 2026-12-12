import { en } from './locales/en';
import { fa } from './locales/fa';

export const ui = { en, fa } as const;

export type UiKey = keyof typeof en;

export function t(lang: string, key: UiKey): string {
  const dict = (ui as Record<string, Record<string, string>>)[lang] ?? ui.en;
  const value = dict[key] ?? (ui.en as Record<string, string>)[key] ?? String(key);
  return String(value);
}
