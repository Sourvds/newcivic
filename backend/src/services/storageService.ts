export function getStoredImageUrl(filename?: string) {
  if (!filename) {
    return undefined;
  }

  return `/uploads/${filename}`;
}

