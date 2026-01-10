'use client'

import { useState } from 'react'
import styles from './ProductImageGallery.module.css'

export default function ProductImageGallery({ product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  
  // Handle both new images array and legacy image_url for backward compatibility
  const images = product.images?.length > 0 
    ? product.images 
    : product.image_url 
      ? [{ image_url: product.image_url, alt_text: product.name }] 
      : []
  
  console.log('ProductImageGallery - Product:', product)
  console.log('ProductImageGallery - Images:', images)
  
  const currentImage = images[currentImageIndex]

  if (!images.length) {
    return (
      <div className={styles.noImage}>
        <svg width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
          <circle cx="8.5" cy="8.5" r="1.5"/>
          <polyline points="21 15 16 10 5 21"/>
        </svg>
        <p>No images available</p>
      </div>
    )
  }

  const handlePrevious = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))
  }

  return (
    <div className={styles.gallery}>
      {/* Main Image */}
      <div className={styles.mainImage}>
        <img 
          src={currentImage.image_url} 
          alt={currentImage.alt_text || product.name}
          loading="eager"
        />
        
        {/* Navigation Arrows - Only show if multiple images */}
        {images.length > 1 && (
          <>
            <button 
              onClick={handlePrevious}
              className={`${styles.navButton} ${styles.navPrev}`}
              aria-label="Previous image"
            >
              &#8249;
            </button>
            <button 
              onClick={handleNext}
              className={`${styles.navButton} ${styles.navNext}`}
              aria-label="Next image"
            >
              &#8250;
            </button>
          </>
        )}

        {/* Image Counter */}
        {images.length > 1 && (
          <div className={styles.imageCounter}>
            {currentImageIndex + 1} / {images.length}
          </div>
        )}
      </div>
      
      {/* Thumbnail Navigation - Only show if multiple images */}
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={image.id || index}
              onClick={() => setCurrentImageIndex(index)}
              className={`${styles.thumbnail} ${index === currentImageIndex ? styles.active : ''}`}
              aria-label={`View image ${index + 1}`}
            >
              <img 
                src={image.image_url} 
                alt={image.alt_text || `${product.name} ${index + 1}`}
                loading="lazy"
              />
              {image.is_primary && (
                <div className={styles.primaryBadge}>Primary</div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
