import { existsSync } from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { assets } from "@/data/assets";
import { projects } from "@/data/projects";

/**
 * Reports which optional real assets are present under `public/`.
 * Client components call this once, then swap placeholders for real files.
 * Checking on the server keeps missing optional files out of the browser
 * console (no 404 noise) and picks up newly added files without a rebuild.
 */
const OPTIONAL_ASSETS: string[] = [
  assets.lanyard.card.real,
  assets.lanyard.cardBack.real,
  assets.lanyard.strap.real,
  assets.profile.real,
  ...projects.map((project) => project.image),
];

export async function GET() {
  await connection();
  const existing = OPTIONAL_ASSETS.filter((file) =>
    existsSync(path.join(process.cwd(), "public", file)),
  );

  return Response.json(
    { existing },
    { headers: { "Cache-Control": "no-store" } },
  );
}
