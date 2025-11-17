import React, { useState } from "react";
import axios from "axios";
import "./ImageUpload.css";

function ImageUpload({ apiBaseUrl, onUploadSuccess }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    // Validate file type
    const allowedTypes = ["image/jpeg", "image/png"];
    if (!allowedTypes.includes(file.type)) {
      setError("Only JPEG and PNG images are allowed.");
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    // Validate file size (3 MB)
    const maxSize = 3 * 1024 * 1024;
    if (file.size > maxSize) {
      setError("File size must be less than 3 MB.");
      setSelectedFile(null);
      setPreview(null);
      return;
    }

    setError(null);
    setSelectedFile(file);

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("image", selectedFile);

    try {
      setUploading(true);
      setUploadProgress(0);
      setError(null);

      const response = await axios.post(`${apiBaseUrl}/upload`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress(percentCompleted);
        },
      });

      // Success
      onUploadSuccess(response.data.image);

      // Reset form
      setSelectedFile(null);
      setPreview(null);
      setUploadProgress(0);

      // Reset file input
      document.getElementById("file-input").value = "";
    } catch (err) {
      console.error("Upload error:", err);
      setError(
        err.response?.data?.error || "Failed to upload image. Please try again."
      );
      setUploadProgress(0);
    } finally {
      setUploading(false);
    }
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreview(null);
    setError(null);
    setUploadProgress(0);
    document.getElementById("file-input").value = "";
  };

  return (
    <div className="upload-section">
      <div className="upload-card">
        <h2>Upload Image</h2>

        {error && <div className="error-message">⚠️ {error}</div>}

        <div className="file-input-wrapper">
          <input
            id="file-input"
            type="file"
            accept="image/jpeg,image/png"
            onChange={handleFileSelect}
            disabled={uploading}
            className="file-input"
          />
          <label htmlFor="file-input" className="file-label">
            {selectedFile ? "📄 Change File" : "📁 Choose File"}
          </label>
        </div>

        {selectedFile && (
          <div className="file-info">
            <p>
              <strong>Selected:</strong> {selectedFile.name}
            </p>
            <p>
              <strong>Size:</strong> {(selectedFile.size / 1024).toFixed(2)} KB
            </p>
            <p>
              <strong>Type:</strong> {selectedFile.type}
            </p>
          </div>
        )}

        {preview && (
          <div className="preview-container">
            <img src={preview} alt="Preview" className="preview-image" />
          </div>
        )}

        {uploading && (
          <div className="progress-container">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="progress-text">{uploadProgress}% uploaded</p>
          </div>
        )}

        <div className="button-group">
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="btn btn-primary"
          >
            {uploading ? "⏳ Uploading..." : "⬆️ Upload"}
          </button>
          {selectedFile && !uploading && (
            <button onClick={handleCancel} className="btn btn-secondary">
              ❌ Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default ImageUpload;
