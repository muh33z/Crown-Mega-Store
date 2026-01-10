'use client'

import { useState, useRef } from 'react'
import { uploadToCloudinary } from '@/lib/cloudinary'
import toast from 'react-hot-toast'
import styles from './MultiImageUpload.module.css'

export default function MultiImageUpload({ 
    images = [],
    onImagesChange,
    disabled = false,
    maxImages = 10
}) {
    const [uploading, setUploading] = useState(false)
    const [draggedIndex, setDraggedIndex] = useState(null)
    const fileInputRef = useRef(null)

    const validateFile = (file) => {
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        if (!allowedTypes.includes(file.type)) {
            throw new Error('Please upload a valid image file (JPEG, PNG, or WebP)')
        }

        const maxSize = 5 * 1024 * 1024 // 5MB
        if (file.size > maxSize) {
            throw new Error('File size must be less than 5MB')
        }

        return true
    }

    const handleFileUpload = async (files) => {
        if (images.length >= maxImages) {
            toast.error(`Maximum ${maxImages} images allowed`)
            return
        }

        const filesToUpload = Array.from(files).slice(0, maxImages - images.length)
        
        try {
            setUploading(true)
            const uploadPromises = filesToUpload.map(async (file, index) => {
                validateFile(file)
                const result = await uploadToCloudinary(file)
                return {
                    image_url: result.url,
                    alt_text: '',
                    display_order: images.length + index,
                    is_primary: images.length === 0 && index === 0 // First image is primary by default
                }
            })

            const uploadedImages = await Promise.all(uploadPromises)
            console.log('Uploaded images:', uploadedImages)
            onImagesChange([...images, ...uploadedImages])
            toast.success(`${uploadedImages.length} image(s) uploaded successfully`)
        } catch (error) {
            console.error('Upload error:', error)
            toast.error(error.message || 'Failed to upload images')
        } finally {
            setUploading(false)
        }
    }

    const handleFileSelect = (e) => {
        const files = e.target.files
        if (files && files.length > 0) {
            handleFileUpload(files)
        }
        // Reset input value to allow re-uploading the same file
        e.target.value = ''
    }

    const removeImage = (index) => {
        const newImages = images.filter((_, i) => i !== index)
        
        // If we removed the primary image, make the first remaining image primary
        if (images[index].is_primary && newImages.length > 0) {
            newImages[0].is_primary = true
        }
        
        // Update display_order
        newImages.forEach((img, i) => {
            img.display_order = i
        })
        
        onImagesChange(newImages)
    }

    const setPrimaryImage = (index) => {
        const newImages = images.map((img, i) => ({
            ...img,
            is_primary: i === index
        }))
        onImagesChange(newImages)
    }

    const updateAltText = (index, altText) => {
        const newImages = [...images]
        newImages[index] = { ...newImages[index], alt_text: altText }
        onImagesChange(newImages)
    }

    const handleDragStart = (e, index) => {
        setDraggedIndex(index)
        e.dataTransfer.effectAllowed = 'move'
    }

    const handleDragOver = (e, index) => {
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
    }

    const handleDrop = (e, dropIndex) => {
        e.preventDefault()
        
        if (draggedIndex === null || draggedIndex === dropIndex) {
            setDraggedIndex(null)
            return
        }

        const newImages = [...images]
        const [draggedImage] = newImages.splice(draggedIndex, 1)
        newImages.splice(dropIndex, 0, draggedImage)
        
        // Update display_order
        newImages.forEach((img, i) => {
            img.display_order = i
        })
        
        onImagesChange(newImages)
        setDraggedIndex(null)
    }

    const handleDragEnd = () => {
        setDraggedIndex(null)
    }

    const moveImage = (fromIndex, direction) => {
        const toIndex = direction === 'up' ? fromIndex - 1 : fromIndex + 1
        
        if (toIndex < 0 || toIndex >= images.length) return
        
        const newImages = [...images]
        const [movedImage] = newImages.splice(fromIndex, 1)
        newImages.splice(toIndex, 0, movedImage)
        
        // Update display_order
        newImages.forEach((img, i) => {
            img.display_order = i
        })
        
        onImagesChange(newImages)
    }

    return (
        <div className={styles.container}>
            {/* Current Images */}
            {images.length > 0 && (
                <div className={styles.imagesList}>
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className={`${styles.imageItem} ${draggedIndex === index ? styles.dragging : ''}`}
                            draggable={!disabled}
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDrop={(e) => handleDrop(e, index)}
                            onDragEnd={handleDragEnd}
                        >
                            <div className={styles.imagePreview}>
                                <img src={image.image_url} alt={image.alt_text || `Image ${index + 1}`} />
                                {image.is_primary && (
                                    <span className={styles.primaryBadge}>Primary</span>
                                )}
                                <div className={styles.imageOrder}>{index + 1}</div>
                            </div>
                            
                            <div className={styles.imageControls}>
                                <input
                                    type="text"
                                    placeholder="Alt text (optional)"
                                    value={image.alt_text || ''}
                                    onChange={(e) => updateAltText(index, e.target.value)}
                                    className={styles.altTextInput}
                                    disabled={disabled}
                                />
                                
                                <div className={styles.buttonGroup}>
                                    {!image.is_primary && (
                                        <button
                                            type="button"
                                            onClick={() => setPrimaryImage(index)}
                                            className={styles.setPrimaryButton}
                                            disabled={disabled}
                                            title="Set as primary image"
                                        >
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                                            </svg>
                                        </button>
                                    )}
                                    
                                    <button
                                        type="button"
                                        onClick={() => moveImage(index, 'up')}
                                        className={styles.moveButton}
                                        disabled={disabled || index === 0}
                                        title="Move up"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <polyline points="18 15 12 9 6 15"/>
                                        </svg>
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => moveImage(index, 'down')}
                                        className={styles.moveButton}
                                        disabled={disabled || index === images.length - 1}
                                        title="Move down"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <polyline points="6 9 12 15 18 9"/>
                                        </svg>
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => removeImage(index)}
                                        className={styles.removeButton}
                                        disabled={disabled}
                                        title="Remove image"
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                            <line x1="18" y1="6" x2="6" y2="18"/>
                                            <line x1="6" y1="6" x2="18" y2="18"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* Upload Button */}
            {images.length < maxImages && (
                <div className={styles.uploadSection}>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                        disabled={disabled || uploading}
                    />
                    
                    <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className={styles.uploadButton}
                        disabled={disabled || uploading}
                    >
                        {uploading ? (
                            <>
                                <div className={styles.spinner}></div>
                                Uploading...
                            </>
                        ) : (
                            <>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                                </svg>
                                Add Images ({images.length}/{maxImages})
                            </>
                        )}
                    </button>
                    <p className={styles.uploadHint}>
                        Click to upload or drag and drop images to reorder • PNG, JPG, WebP up to 5MB each
                    </p>
                </div>
            )}
        </div>
    )
}
