import React, { useState } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [images, setImages] = useState([
    { id: 1, url: '', alt: 'Sales Team 2023' },
    { id: 2, url: '', alt: 'Conference Event' },
    { id: 3, url: '', alt: 'Team Building' },
  ]);

  const addImage = () => {
    const newImage = {
      id: images.length + 1,
      url: '',
      alt: `Gallery Image ${images.length + 1}`
    };
    setImages([...images, newImage]);
  };

  return (
    <div className="gallery-widget">
      <div className="gallery-header">
        <h2 className="gallery-title">Gallery</h2>
        <button
          onClick={addImage}
          className="add-image-btn"
        >
          ADD IMAGE
        </button>
      </div>

      <div className="image-grid">
        {images.map((image) => (
          <div
            key={image.id}
            className="image-placeholder"
          >
            <span className="placeholder-text">Image {image.id}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;