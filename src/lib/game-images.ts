import fs from "node:fs";
import path from "node:path";
import { ACTIVITIES } from "@/config/site";

const IMAGE_EXTENSIONS = new Set([".jpeg", ".jpg", ".png", ".webp"]);

function normalizeName(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Scans public/images and public/ at request time so any user-provided
 * game photo (.jpeg / .jpg / .png / .webp) matching one of the 9 company
 * games or PlayStation rooms is picked up automatically with zero 404 errors.
 */
export function resolveAvailableActivityImages(): Record<string, string> {
  const publicDir = path.join(process.cwd(), "public");
  const imagesDir = path.join(publicDir, "images");

  const candidates: { normalized: string; url: string }[] = [];

  const scanDir = (dir: string, urlPrefix: string) => {
    try {
      if (!fs.existsSync(dir)) return;
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      for (const entry of entries) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTENSIONS.has(ext)) continue;
        const stem = path.basename(entry.name, ext);
        candidates.push({
          normalized: normalizeName(stem),
          url: `${urlPrefix}/${encodeURIComponent(entry.name)}`.replace(
            /%20/g,
            "%20",
          ),
        });
      }
    } catch {
      // Ignore directory read failure cleanly
    }
  };

  // Prefer files inside /images first, then root /public
  scanDir(imagesDir, "/images");
  scanDir(publicDir, "");

  const resolved: Record<string, string> = {};

  for (const activity of ACTIVITIES) {
    let matchedUrl: string | undefined;

    const hintedFilename = activity.photoFilenameHint.replace(/\.[^.]+$/, "");
    const hintedImage = candidates.find(
      (candidate) => candidate.normalized === normalizeName(hintedFilename),
    );
    if (hintedImage) {
      matchedUrl = hintedImage.url;
    }

    for (const token of activity.matchTokens) {
      if (matchedUrl) break;
      const normalizedToken = normalizeName(token);
      const exact = candidates.find((c) => c.normalized === normalizedToken);
      if (exact) {
        matchedUrl = exact.url;
        break;
      }
    }

    if (!matchedUrl) {
      for (const token of activity.matchTokens) {
        const normalizedToken = normalizeName(token);
        const partial = candidates.find(
          (c) =>
            c.normalized.includes(normalizedToken) ||
            normalizedToken.includes(c.normalized),
        );
        if (partial && partial.normalized !== "logo") {
          matchedUrl = partial.url;
          break;
        }
      }
    }

    if (matchedUrl) {
      resolved[activity.id] = matchedUrl;
    } else if (activity.defaultImage) {
      resolved[activity.id] = activity.defaultImage;
    }
  }

  return resolved;
}
