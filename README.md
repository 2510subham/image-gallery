# 📸 Mini Image Gallery

A simple and elegant full-stack application for uploading and managing images. Users can upload images one at a time, view them in a responsive gallery grid, and delete images as needed.

## ✨ Features

- ✅ Upload one image at a time (JPEG/PNG, max 3 MB)
- ✅ Real-time upload progress indicator
- ✅ Instant gallery display of uploaded images
- ✅ Delete images with confirmation
- ✅ Responsive design for all screen sizes
- ✅ Clean and modern UI
- ✅ In-memory storage (no database required)

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **Multer** for file upload handling
- **CORS** for cross-origin requests
- **UUID** for unique image identifiers

### Frontend
- **React** (Create React App)
- **Axios** for HTTP requests
- **CSS3** for styling with gradients and animations

## 📋 Requirements

- **Node.js** (v14 or higher)
- **npm** (v6 or higher)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd assignment
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Start the backend server:

```bash
npm start
```

The backend server will run on **http://localhost:5000**

**Available Scripts:**
- `npm start` - Start the server
- `npm run dev` - Start with nodemon for auto-reload

### 3. Frontend Setup

Open a new terminal, navigate to the frontend directory and install dependencies:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will run on **http://localhost:3000** and automatically open in your browser.

## 📡 API Endpoints

### POST /upload
Upload a single image file.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `image` (file)

**Validations:**
- File must exist
- File must be JPEG or PNG
- File size must be ≤ 3 MB

**Response (Success):**
```json
{
  "message": "Image uploaded successfully",
  "image": {
    "id": "uuid",
    "filename": "example.jpg",
    "mimetype": "image/jpeg",
    "size": 524288,
    "uploadedAt": "2025-11-17T10:30:00.000Z"
  }
}
```

**Response (Error):**
```json
{
  "error": "Error message"
}
```

### GET /images
Get all uploaded images metadata.

**Response:**
```json
{
  "images": [
    {
      "id": "uuid",
      "filename": "example.jpg",
      "mimetype": "image/jpeg",
      "size": 524288,
      "uploadedAt": "2025-11-17T10:30:00.000Z"
    }
  ]
}
```

### GET /images/:id
Get a specific image by ID.

**Response:** Binary image data with appropriate Content-Type header

### DELETE /images/:id
Delete a specific image by ID.

**Response:**
```json
{
  "message": "Image deleted successfully"
}
```

## 🎨 Design Choices

### Backend Architecture

1. **In-Memory Storage**: Images are stored in a JavaScript `Map` object, making the application lightweight and easy to run without database setup. This is perfect for a demo/assignment but note that images will be lost on server restart.

2. **Multer Integration**: Used Multer middleware for efficient multipart/form-data handling with built-in file size limits and filtering.

3. **Validation Layer**: Multiple validation checks ensure data integrity:
   - File existence check
   - MIME type validation (JPEG/PNG only)
   - File size limit (3 MB)

4. **RESTful API Design**: Clear endpoint structure following REST conventions with proper HTTP methods and status codes.

5. **Error Handling**: Comprehensive error handling with descriptive messages for better debugging and user feedback.

### Frontend Architecture

1. **Component Structure**: Modular design with two main components:
   - `ImageUpload`: Handles file selection, validation, and upload
   - `ImageGallery`: Displays images in a grid with delete functionality

2. **Real-Time Feedback**: 
   - File preview before upload
   - Progress bar showing upload percentage
   - Instant gallery updates after upload

3. **User Experience**:
   - Client-side validation before upload
   - Confirmation dialog before deletion
   - Loading states and error messages
   - Responsive design for mobile, tablet, and desktop

4. **Modern UI**: 
   - Gradient backgrounds and cards
   - Smooth animations and hover effects
   - Clean typography and spacing
   - Accessible buttons and interactions
