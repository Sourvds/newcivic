export function getStoredImageUrl(file?: Express.Multer.File) {
  if (!file) {
    return undefined;
  }

  const encoded = file.buffer.toString("base64");
  return `data:${file.mimetype};base64,${encoded}`;
}
