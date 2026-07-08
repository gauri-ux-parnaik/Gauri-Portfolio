# Portfolio Images — drop your files here

This folder holds the personal image assets for the portfolio. Right now every
image renders as an elegant **placeholder** (an icon + label). To show your real
images, just drop files with the exact names below into this folder (or edit the
paths in `src/lib/portfolio-data.ts`).

## Files to add

| File                  | Where it shows up            | Suggested size   |
| --------------------- | ---------------------------- | ---------------- |
| `profile.jpg`         | Home page hero (circular)    | 600 × 600 (sq)   |
| `about.jpg`           | About page (square portrait) | 800 × 800 (sq)   |
| `work/featured.jpg`   | My Work — featured project   | 1200 × 900       |
| `work/p1.jpg` … `p8.jpg` | My Work — project cards    | 1000 × 750       |

## Tips

- Any common format works: `.jpg`, `.png`, `.webp`.
- Square images look best for the profile/about photos.
- Project thumbnails are landscape (4:3) — they will be cropped to fit.
- To change a path or add a new social link, edit
  `src/lib/portfolio-data.ts`.
