import { existsSync } from 'node:fs';
import { join } from 'node:path';

/** Use a shared slug-based cover for translated posts unless a post overrides it. */
export function resolveCover(postId: string, cover?: string) {
  const path = cover ?? `/covers/${postId}.png`;
  if (/^https?:\/\//i.test(path)) return path;

  const publicPath = join(process.cwd(), 'public', path.replace(/^\/+/, ''));
  return existsSync(publicPath) ? path : undefined;
}
