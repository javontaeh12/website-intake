export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isValidPhone(phone: string): boolean {
  if (!phone) return true; // optional field
  return /^[\d\s\-+().]{7,20}$/.test(phone);
}

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/svg+xml",
];

const ALLOWED_FILE_TYPES = [
  ...ALLOWED_IMAGE_TYPES,
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
  "text/csv",
];

const MAX_LOGO_SIZE = 10 * 1024 * 1024; // 10MB
const MAX_FILE_SIZE = 25 * 1024 * 1024; // 25MB

export function validateLogo(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Logo must be an image file (JPEG, PNG, GIF, WebP, or SVG)";
  }
  if (file.size > MAX_LOGO_SIZE) {
    return "Logo must be under 10MB";
  }
  return null;
}

export function validateFile(file: File): string | null {
  if (!ALLOWED_FILE_TYPES.includes(file.type)) {
    return `${file.name}: Unsupported file type. Allowed: images, PDF, Word, Excel, text`;
  }
  if (file.size > MAX_FILE_SIZE) {
    return `${file.name}: File must be under 25MB`;
  }
  return null;
}
