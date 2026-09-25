# Images

All files in this folder are **placeholders** (abstract SVGs labelled "PLACEHOLDER").
Replace them with official material once provided by the team.

| Folder | Used by | Recommended format |
|---|---|---|
| `hero/` | Hero background | 2400×1350 or larger, 16:9, subject on the right |
| `team/` | Team section (`primary` 4:5, `secondary` 4:3) | 1600×2000 / 1600×1200 |
| `racing/` | Championships (16:10) and race weekend background (16:9) | 1600×1000 / 2400×1350 |
| `riders/` | Rider cards, 4:5 portrait | 1200×1500 |
| `news/` | News cards, 3:2 | 1200×800 |
| `partners/` | Partner logos, monochrome white on transparent | SVG, ~320×120 |
| `gallery/` | Gallery mosaic | Long side ≥ 2000px |
| `cta/` | Final CTA background | 2400×1350 |
| `brand/` | Official logo (to be added) | SVG |

## How to replace

1. Add the new file (JPG/WebP for photos, SVG for logos) to the matching folder.
2. Update `src`, `alt`, `width`, `height` in the related file under `data/` and remove `isPlaceholder`.
3. Photos are optimised automatically by `next/image`; SVGs are served as-is.

Always write a descriptive `alt` text, and check image usage rights before publishing.
