"use client";

/**
 * Trả về bản ảnh đã thu nhỏ sẵn (tạo bằng scripts/resize-images.py) thay vì
 * dùng Image Optimization của Vercel. Ảnh nào không có bản nhỏ thì dùng ảnh gốc.
 */
const VARIANT_WIDTHS = [256, 480, 828, 1200];

const ORIGINAL_WIDTHS: Record<string, number> = {
  "/assets/bao-trang/hero-dragon-bridge-transfer.webp": 1672,
  "/assets/bao-trang/journey-da-nang.webp": 1448,
  "/assets/bao-trang/journey-hue.webp": 1448,
  "/assets/bao-trang/journey-quang-binh.webp": 1448,
  "/assets/bao-trang/journey-quang-tri.webp": 1448,
  "/assets/bao-trang/logo-full.webp": 768,
  "/assets/bao-trang/vehicle-everest.webp": 1448,
  "/assets/bao-trang/vehicle-innova.webp": 1448,
  "/assets/bao-trang/vehicle-vf6.webp": 1448,
  "/assets/bao-trang/vehicle-xpander.webp": 1448,
  "/assets/bao-trang/place-dong-ha.webp": 1448,
  "/assets/bao-trang/place-la-vang.webp": 1448,
  "/assets/bao-trang/place-gio-linh.webp": 1448,
  "/assets/bao-trang/place-cua-viet.webp": 1448,
  "/assets/bao-trang/place-vinh-linh.webp": 1448,
  "/assets/bao-trang/place-lao-bao.webp": 1448,
};

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const originalWidth = ORIGINAL_WIDTHS[src];
  if (!originalWidth) return src;

  const variant = VARIANT_WIDTHS.find((w) => w >= width && w < originalWidth);
  return variant ? src.replace(/\.webp$/, `-w${variant}.webp`) : src;
}
