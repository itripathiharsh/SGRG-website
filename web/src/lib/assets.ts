import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");

/**
 * Server-only: checks at build time whether a file referenced by its public
 * path (e.g. "/images/foo.jpg") actually exists in /public.
 *
 * Lets a page reference artwork that has not been produced yet and fall back
 * to a non-photographic treatment, instead of shipping a broken <img>.
 * Only call this from Server Components.
 */
export function assetExists(publicPath?: string): boolean {
  if (!publicPath || !publicPath.startsWith("/")) return false;

  // Keep lookups inside /public — reject traversal and absolute escapes.
  const resolved = path.resolve(PUBLIC_DIR, `.${publicPath}`);
  if (resolved !== PUBLIC_DIR && !resolved.startsWith(PUBLIC_DIR + path.sep)) {
    return false;
  }

  try {
    return fs.statSync(resolved).isFile();
  } catch {
    return false;
  }
}
