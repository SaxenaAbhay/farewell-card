import { readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";

import { REPO_IMAGE_EXT, resolveCaseInsensitiveChildDir } from "@/lib/repoImages";

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
};

function safeSingleSegment(value: string): boolean {
  return value.length > 0 && !value.includes("/") && !value.includes("\\") && value !== "." && value !== "..";
}

type RouteParams = { folder: string; path: string[] };

export async function GET(
  _request: Request,
  context: { params: Promise<RouteParams> },
): Promise<Response> {
  const { folder, path: segments } = await context.params;

  if (!safeSingleSegment(folder) || !Array.isArray(segments) || segments.length === 0) {
    return new Response("Not found", { status: 404 });
  }

  for (const seg of segments) {
    if (!safeSingleSegment(seg)) {
      return new Response("Not found", { status: 404 });
    }
  }

  const filename = segments[segments.length - 1];
  if (!REPO_IMAGE_EXT.test(filename)) {
    return new Response("Not found", { status: 404 });
  }

  const imagesRoot = resolve(process.cwd(), "images");
  const resolvedFolder = resolveCaseInsensitiveChildDir(imagesRoot, folder);
  if (!resolvedFolder) {
    return new Response("Not found", { status: 404 });
  }

  const seniorDir = resolve(imagesRoot, resolvedFolder);
  const filePath = resolve(seniorDir, ...segments);
  const relToSenior = relative(seniorDir, filePath);
  if (relToSenior.startsWith("..") || relToSenior === "") {
    return new Response("Not found", { status: 404 });
  }

  try {
    const buf = await readFile(filePath);
    const dot = filename.lastIndexOf(".");
    const ext = dot >= 0 ? filename.slice(dot).toLowerCase() : "";
    const contentType = MIME_BY_EXT[ext] ?? "application/octet-stream";
    return new Response(buf, {
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
