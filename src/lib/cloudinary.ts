import type { ImageLoaderProps } from 'next/image';

export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  if (!cloudName) return src;
  const q = quality ?? 75;
  return `https://res.cloudinary.com/${cloudName}/image/upload/w_${width},q_${q},f_auto/${src}`;
}
