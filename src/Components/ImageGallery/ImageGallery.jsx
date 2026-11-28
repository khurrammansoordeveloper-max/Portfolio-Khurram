import React, { useState } from 'react';
import data1 from '../../assets/Images/Data.jpg';
import data2 from '../../assets/Images/App.png';
import data3 from '../../assets/Images/Datab.png';
import data4 from '../../assets/Images/Javascript1.png';
import data5 from '../../assets/Images/Javascript2.png';
import data6 from '../../assets/Images/ModernAI.png';
import data7 from '../../assets/Images/UIUX.png';
import data8 from '../../assets/Images/web.png';
import data9 from '../../assets/Images/Capture.jpg';
import './ImageGallery.css';

const images = [
  { id: 1, src: data1, alt: 'Data.jpg' },
  { id: 2, src: data2, alt: 'App' },
  { id: 3, src: data3, alt: 'Datab' },
  { id: 4, src: data4, alt: 'JavaScript1' },
  { id: 5, src: data5, alt: 'JavaScript2' },
  { id: 6, src: data6, alt: 'ModernAI' },
  { id: 7, src: data7, alt: 'UI/UX' },
  { id: 8, src: data8, alt: 'Web' },
  { id: 9, src: data9, alt: 'Capture' },
];

export default function ImageGallery() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openModal = (index) => setSelectedIndex(index);
  const closeModal = () => setSelectedIndex(null);

  const showPrev = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const showNext = (e) => {
    e.stopPropagation();
    setSelectedIndex((prev) =>
      prev === images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section id="ImageGallery" className="gallery-container-video">
      {/* Video Gallery Heading */}
       <header style={{ textAlign: 'center', padding: '20px 0' }}>
        <h1 className= "text-4xl font-bold text-yellow-500" > My Image Gallery </h1>
        <p className=" text-4xl font-bold text-yellow-500">
          Explore My Creative Collection
        </p>
      </header>
      {/* Thumbnail Grid */}
      <div className="gallery-grid">
        {images.map((image, index) => (
          <div
            key={image.id}
            className="gallery-item"
            onClick={() => openModal(index)}
          >
            <img
              src={image.src}
              alt={image.alt}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="lightbox-overlay" onClick={closeModal}>
          <button className="lightbox-close" onClick={closeModal}>
            &times; 
          </button>

          <button className="lightbox-prev" onClick={showPrev}>
            &#10094;
          </button>

          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
            />

            <p className="lightbox-caption">
              {images[selectedIndex].alt}
            </p>
          </div>

          <button className="lightbox-next" onClick={showNext}>
            &#10095;
          </button>
        </div>
      )}
    </section>
  );
}