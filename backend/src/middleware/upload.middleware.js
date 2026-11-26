
import multer from "multer";
import { AppError } from "../utils/appError.js";

// 1. Store uploaded files in memory
const storage = multer.memoryStorage();

// 2. Allow only specific image formats
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (allowedMimeTypes.includes(file.mimetype)) {
    return cb(null, true);
  }

  return cb(
    new AppError(
      "Only JPEG, PNG, and WebP images are allowed",
      400
    )
  );
};

// 3. Configure Multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },
});

export default upload;
