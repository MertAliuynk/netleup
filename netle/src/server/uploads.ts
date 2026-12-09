import path from "node:path";

// Yüklenen görseller proje kökündeki uploads/ klasöründe durur.
// (public/ kullanılmıyor: Next.js, build'den sonra public'e eklenen dosyaları servis etmez.)
export const UPLOAD_DIR = path.join(process.cwd(), "uploads");

export const UPLOAD_TYPES: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
};

export const MAX_UPLOAD_BYTES = 3 * 1024 * 1024;

export const UPLOAD_NAME = /^[a-f0-9]{24}\.(png|jpg|webp|gif)$/;
