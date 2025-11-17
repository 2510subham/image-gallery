import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import ImageUpload from "./components/ImageUpload";
import ImageGallery from "./components/ImageGallery";

const API_BASE_URL = "http://localhost:5000";

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all images on component mount
  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/images`);
      setImages(response.data.images);
      setError(null);
    } catch (err) {
      console.error("Error fetching images:", err);
      setError("Failed to fetch images. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleUploadSuccess = (newImage) => {
    // Add new image to the gallery
    setImages((prevImages) => [newImage, ...prevImages]);
  };

  const handleDeleteImage = async (imageId) => {
    try {
      await axios.delete(`${API_BASE_URL}/images/${imageId}`);
      // Remove image from state
      setImages((prevImages) => prevImages.filter((img) => img.id !== imageId));
    } catch (err) {
      console.error("Error deleting image:", err);
      alert("Failed to delete image. Please try again.");
    }
  };

  return (
    <div className="App">
      <div className="container">
        <header className="header">
          <h1>📸 Mini Image Gallery</h1>
          <p>Upload and manage your images (max 3MB, JPEG/PNG only)</p>
        </header>

        {error && (
          <div className="error-banner">
            <span>⚠️ {error}</span>
            <button onClick={() => setError(null)}>×</button>
          </div>
        )}

        <ImageUpload
          apiBaseUrl={API_BASE_URL}
          onUploadSuccess={handleUploadSuccess}
        />

        <ImageGallery
          images={images}
          apiBaseUrl={API_BASE_URL}
          onDelete={handleDeleteImage}
          loading={loading}
        />
      </div>
    </div>
  );
}

export default App;
