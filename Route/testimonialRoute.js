import { Router } from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import { createTestimonial, getApprovedTestimonial, getTestimonialById } from '../Controller/testimonial.js';

const router = Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadDir = path.join(__dirname, "..", "uploads");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => cb(null, file.originalname),
});

const upload = multer({ storage });

router.post(
  "/createTestimonial",
  upload.fields([
    { name: "profilePic", maxCount: 1 },
    { name: "media", maxCount: 1 }
  ]),
  createTestimonial
);

router.get("/getTestimonial", getApprovedTestimonial);
router.get("/getTestimonial/:id", getTestimonialById);

export default router;
