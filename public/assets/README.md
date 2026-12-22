# Assets

Two kinds of files live here:

1. **Supplied assets** — real files from Satria, used as-is.
2. **Placeholders** — clearly-labelled SVG stand-ins for files that have not been supplied yet. Each placeholder says what to add. When the real file appears at the expected path, the site picks it up automatically (see "How swapping works" below).

No stock photos, generated lookalikes or fake screenshots are used.

## Supplied (real)

| File | Description |
| ---- | ----------- |
| `mascot/cuking.png` | Pixel-art tuxedo cat, transparent PNG, 522 x 478. Used in the hero and the Mascot section. |
| `mascot/kucing.webm` | Animated cat loop, VP9 with alpha, 756 x 494, 30 fps, ~3.5 s, muted. Plays once when Cuking is clicked/petted (skipped on Safari-like browsers, which cannot show VP9 alpha). |

## Placeholders — drop in the real file to replace

| Placeholder (do not delete) | Real file to add | Where it shows | Suggested size |
| --------------------------- | ---------------- | -------------- | -------------- |
| `lanyard/card.placeholder.svg` | `lanyard/card.png` | Front of the hero badge | 1024 x 1440 (portrait 5:7) |
| `lanyard/card-back.placeholder.svg` | `lanyard/card-back.png` (optional) | Back of the badge when flipped | 1024 x 1440 |
| `lanyard/lanyard.placeholder.svg` | `lanyard/lanyard.png` | Woven strap artwork (horizontal strip, repeats along the strap) | ~1024 x 192 |
| `profile/profile.placeholder.svg` | `profile/profile.png` | About section portrait | 1000 x 1250 (4:5) |
| `projects/project-01.placeholder.svg` | `projects/project-01.png` | Project 01 card (wide) | 1600 x 1000 |
| `projects/project-02.placeholder.svg` | `projects/project-02.png` | Project 02 card (tall) | 1000 x 1250 |
| `projects/project-03.placeholder.svg` | `projects/project-03.png` | Project 03 card (cinema) | 1600 x 900 |

Notes:

- If `card.png` exists but `card-back.png` does not, the back of the badge reuses `card.png`.
- If you add more projects in `src/data/projects.ts`, set `image` and `placeholder` there. You can reuse an existing placeholder SVG or copy one and change its labels. Any image size works; the card crops with `object-cover`, so matching the listed ratio avoids cropping.
- The portrait, project and badge placeholders are intentionally labelled "PLACEHOLDER" so an unfinished asset is never mistaken for final work.
- PNG is the documented format, but the swap checks for the exact filename: `.jpg` or `.webp` also works if you update the `real` path in `src/data/assets.ts` (or `image` in `src/data/projects.ts`).

## How swapping works

- `src/data/assets.ts` lists every real path next to its placeholder.
- `src/app/api/assets/route.ts` checks each real path on the server with `fs.existsSync` and returns the list that exists.
- `src/lib/useAsset.ts` fetches that list once per page load. Files that exist replace their placeholders; files that do not stay as placeholders. No 404s are logged to the browser console.
- Adding a file needs no rebuild: reload the page and it appears. (In production, the file must of course be part of the deployed `public/` folder.)
- Project cards do the same through `image` / `placeholder` in `src/data/projects.ts`.

## Empty folders

`icons/` and `backgrounds/` are reserved for future use. Nothing currently references them; delete them if you do not need them.

## Palette reference (for making badge art that matches)

- Background `#09090b`
- Ink `#f2eee6`
- Muted `#96928a`
- Blush accent `#f29bb0` (soft `#ffc4d2`, deep `#d6547a`)
