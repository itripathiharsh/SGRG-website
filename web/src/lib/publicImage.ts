import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Server only. Returns the first of these /public images that exists, so a
 * planned photo can be referenced before it has been produced.
 */
export function firstPublicImage(
  ...paths: (string | undefined)[]
): string | undefined {
  return paths.find(
    (path) => path && existsSync(join(process.cwd(), "public", path))
  );
}
