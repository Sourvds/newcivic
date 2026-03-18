import multer from "multer";
import { AppError } from "../utils/errors.js";

function fileFilter(_req: Express.Request, file: Express.Multer.File, cb: multer.FileFilterCallback) {
  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!validTypes.includes(file.mimetype)) {
    cb(new AppError("Only JPG, PNG, or WEBP images are supported", 400));
    return;
  }

  cb(null, true);
}

export const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024
  }
});
