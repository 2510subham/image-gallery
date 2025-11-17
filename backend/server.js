const express = require("express");
const multer = require("multer");
const cors = require("cors");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend communication
app.use(cors());
app.use(express.json());

// In-memory storage for images
const imageStore = new Map();

// Configure multer for memory storage
const storage = multer.memoryStorage();

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 3 * 1024 * 1024, // 3 MB limit
  },
  fileFilter: (req, file, cb) => {
    // Validate file type: Only JPEG and PNG
    const allowedMimeTypes = ["image/jpeg", "image/png"];
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only JPEG and PNG are allowed."), false);
    }
  },
});

// POST /upload - Upload a single image
app.post("/upload", (req, res) => {
  const uploadSingle = upload.single("image");

  uploadSingle(req, res, (err) => {
    // Handle multer errors
    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({ error: "File size exceeds 3 MB limit." });
      }
      return res.status(400).json({ error: err.message });
    } else if (err) {
      return res.status(400).json({ error: err.message });
    }

    // Check if file exists
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded." });
    }

    // Generate unique ID and store image
    const imageId = uuidv4();
    const imageData = {
      id: imageId,
      filename: req.file.originalname,
      mimeType: req.file.mimetype,
      data: req.file.buffer, // Binary data
      uploadedAt: new Date().toISOString(),
    };

    imageStore.set(imageId, imageData);

    // Return success response
    res.status(201).json({
      message: "Image uploaded successfully",
      image: {
        id: imageData.id,
        filename: imageData.filename,
        mimeType: imageData.mimeType,
        size: req.file.size,
        uploadedAt: imageData.uploadedAt,
      },
    });
  });
});

// GET /images - Retrieve all images metadata
app.get("/images", (req, res) => {
  const images = Array.from(imageStore.values()).map((img) => ({
    id: img.id,
    filename: img.filename,
    mimeType: img.mimeType,
    uploadedAt: img.uploadedAt,
  }));

  res.json({ images });
});

// GET /images/:id - Retrieve a specific image (binary data)
app.get("/images/:id", (req, res) => {
  const { id } = req.params;
  const image = imageStore.get(id);

  if (!image) {
    return res.status(404).json({ error: "Image not found." });
  }

  // Set appropriate headers and send binary data
  res.set("Content-Type", image.mimeType);
  res.set("Content-Disposition", `inline; filename="${image.filename}"`);
  res.send(image.data);
});

// DELETE /images/:id - Delete an image
app.delete("/images/:id", (req, res) => {
  const { id } = req.params;

  if (!imageStore.has(id)) {
    return res.status(404).json({ error: "Image not found." });
  }

  imageStore.delete(id);
  res.json({ message: "Image deleted successfully", id });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    imagesCount: imageStore.size,
    timestamp: new Date().toISOString(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📸 Image Gallery Backend Ready`);
  console.log(`💾 Images stored in memory (will be lost on restart)`);
});
