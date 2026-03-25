import { existsSync, readdirSync } from "node:fs";
import { join, relative } from "node:path";

/** Matches files we accept for senior card photos (and API serving). */
export const REPO_IMAGE_EXT = /\.(jpe?g|png|webp|gif)$/i;

/** Find a direct child directory whose name matches case-insensitively (helps macOS vs Linux). */
export function resolveCaseInsensitiveChildDir(parent: string, targetName: string): string | null {
  if (!existsSync(parent)) {
    return null;
  }
  const want = targetName.toLowerCase();
  for (const ent of readdirSync(parent, { withFileTypes: true })) {
    if (ent.isDirectory() && ent.name.toLowerCase() === want) {
      return ent.name;
    }
  }
  return null;
}

/** Non-recursive list (single folder). */
export function listSortedImageFiles(dir: string): string[] {
  if (!existsSync(dir)) {
    return [];
  }
  return readdirSync(dir)
    .filter((name) => REPO_IMAGE_EXT.test(name))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

/** All image files under `rootDir`, paths relative to `rootDir` with `/` separators (any depth). */
export function listSortedImageFilesRecursive(rootDir: string): string[] {
  const results: string[] = [];

  function walk(currentDir: string) {
    if (!existsSync(currentDir)) {
      return;
    }
    for (const ent of readdirSync(currentDir, { withFileTypes: true })) {
      if (ent.name.startsWith(".")) {
        continue;
      }
      const full = join(currentDir, ent.name);
      if (ent.isDirectory()) {
        walk(full);
      } else if (ent.isFile() && REPO_IMAGE_EXT.test(ent.name)) {
        results.push(relative(rootDir, full).split(/[/\\]/).join("/"));
      }
    }
  }

  walk(rootDir);
  return results.sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function buildRepoImageApiUrl(repoFolder: string, relativePathFromSenior: string): string {
  const normalized = relativePathFromSenior.replace(/\\/g, "/");
  const segments = [repoFolder, ...normalized.split("/").filter(Boolean)];
  return `/api/content-images/${segments.map((s) => encodeURIComponent(s)).join("/")}`;
}

function buildPublicStaticUrl(pubFolder: string, relativePathFromSenior: string): string {
  const normalized = relativePathFromSenior.replace(/\\/g, "/");
  const segments = [pubFolder, ...normalized.split("/").filter(Boolean)];
  return `/images/${segments.map((s) => encodeURIComponent(s)).join("/")}`;
}

/**
 * Photo URLs for a senior: prefer repo `images/<Name>/` via API, else `public/images/<Name>/` as static `/images/...`.
 * Recurses into subfolders (e.g. exported WhatsApp albums).
 */
export function loadSeniorPhotoUrlsFromDisk(displayName: string): string[] {
  const cwd = process.cwd();
  const imagesRoot = join(cwd, "images");
  const publicImagesRoot = join(cwd, "public", "images");

  const repoFolder = resolveCaseInsensitiveChildDir(imagesRoot, displayName);
  if (repoFolder) {
    const seniorDir = join(imagesRoot, repoFolder);
    const files = listSortedImageFilesRecursive(seniorDir);
    if (files.length > 0) {
      return files.map((rel) => buildRepoImageApiUrl(repoFolder, rel));
    }
  }

  const pubFolder = resolveCaseInsensitiveChildDir(publicImagesRoot, displayName);
  if (pubFolder) {
    const seniorDir = join(publicImagesRoot, pubFolder);
    const files = listSortedImageFilesRecursive(seniorDir);
    if (files.length > 0) {
      return files.map((rel) => buildPublicStaticUrl(pubFolder, rel));
    }
  }

  return [];
}
