/**
 * Local PNG paths under `public/assets/images/`.
 * Alt strings describe the intended asset (placeholder until files exist).
 */
export const logoAsset = {
  src: "/assets/images/logo.png",
  alt: "[Placeholder] PAK Transport company logo — add logo.png in public/assets/images/",
} as const;

/** Order: row1 left → right, row2 left → right (equal tiles in `app/page.tsx`). */
export const galleryAssets = [
  {
    src: "/assets/images/image-1.png",
    alt: "[Placeholder] Gallery image 1 — add image-1.png",
  },
  {
    src: "/assets/images/image-2.png",
    alt: "[Placeholder] Gallery image 2 — add image-2.png",
  },
  {
    src: "/assets/images/image-3.png",
    alt: "[Placeholder] Gallery image 3 — add image-3.png",
  },
  {
    src: "/assets/images/image-4.png",
    alt: "[Placeholder] Gallery image 4 — add image-4.png",
  },
] as const;
