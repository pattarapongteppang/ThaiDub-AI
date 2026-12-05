const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const crypto = require("crypto");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

const uploadDir = "/tmp/thaidub-uploads";
fs.mkdirSync(uploadDir, { recursive: true });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    name: "ThaiDub AI",
    upload: "ready"
  });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, crypto.randomUUID() + ext);
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: 200 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    const allowed = [
      "video/mp4",
      "video/quicktime",
      "video/webm"
    ];

    if (allowed.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("รองรับเฉพาะ MP4, MOV และ WebM"));
    }
  }
});

app.post("/api/upload", upload.single("video"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "กรุณาเลือกวิดีโอ"
    });
  }

  res.json({
    success: true,
    message: "อัปโหลดวิดีโอสำเร็จ",
    file: {
      id: path.basename(req.file.filename, path.extname(req.file.filename)),
      name: req.file.originalname,
      size: req.file.size
    }
  });
});

app.use((err, req, res, next) => {
  res.status(400).json({
    success: false,
    message: err.message || "เกิดข้อผิดพลาด"
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`ThaiDub AI running on port ${PORT}`);
})
