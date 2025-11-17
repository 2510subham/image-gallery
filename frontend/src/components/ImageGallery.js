import React, { useState } from "react";
import "./ImageGallery.css";

function ImageGallery({ images, apiBaseUrl, onDelete, loading }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (imageId) => {
    if (!window.confirm("Are you sure you want to delete this image?")) {
      return;
    }

    setDeletingId(imageId);
    await onDelete(imageId);
    setDeletingId(null);
  };

  if (loading) {
    return (
      <div className="gallery-section">
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading images...</p>
        </div>
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="gallery-section">
        <div className="empty-state">
          <div className="empty-icon">🖼️</div>
          <h3>No Images Yet</h3>
          <p>Upload your first image to get started!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-section">
      <div className="gallery-header">
        <h2>Gallery</h2>
        <span className="image-count">
          {images.length} image{images.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div className="gallery-grid">
        {images.map((image) => (
          <div key={image.id} className="gallery-item">
            <div className="image-wrapper">
              <img
                src={`${apiBaseUrl}/images/${image.id}`}
                alt={image.filename}
                className="gallery-image"
                loading="lazy"
              />
              <div className="image-overlay">
                <button
                  onClick={() => handleDelete(image.id)}
                  disabled={deletingId === image.id}
                  className="delete-btn"
                  title="Delete image"
                >
                  {deletingId === image.id ? "⏳" : "🗑️"}
                </button>
              </div>
            </div>
            <div className="image-info">
              <p className="image-filename" title={image.filename}>
                {image.filename}
              </p>
              <p className="image-date">
                {new Date(image.uploadedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImageGallery;
