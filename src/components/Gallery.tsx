import React, { useCallback, useEffect, useState } from 'react'
import { FaAngleLeft, FaAngleRight, FaTimes } from 'react-icons/fa'
import { DesignImage } from '../data/works'
import './Gallery.scss'

type GalleryProps = {
    images: DesignImage[],
    className?: string
}

/**
 * A row of images that open in an overlay. In the overlay, the arrows (on screen or on the
 * keyboard) step through the images and Escape closes it.
 */
const Gallery: React.FC<GalleryProps> = ({ images, className = '' }) => {
    const [open, setOpen] = useState<number | null>(null)

    const step = useCallback((by: number) => {
        setOpen((current) => current === null ? current : (current + by + images.length) % images.length)
    }, [images.length])

    useEffect(() => {
        if (open === null) return
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setOpen(null)
            if (event.key === 'ArrowRight') step(1)
            if (event.key === 'ArrowLeft') step(-1)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, step])

    return (
        <>
            <div className={`gallery ${className}`}>
                {images.map((image, index) => (
                    <button key={image.src} type='button' style={{ '--r': image.width / image.height } as React.CSSProperties} onClick={() => setOpen(index)} aria-label={`Open ${image.alt}`}>
                        <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading='lazy' decoding='async' />
                    </button>
                ))}
            </div>
            {open !== null &&
                <div className='gallery-overlay' role='dialog' aria-modal='true' aria-label={images[open].alt} onClick={() => setOpen(null)}>
                    <img src={images[open].src} alt={images[open].alt} />
                    <button type='button' className='close' aria-label='Close' onClick={() => setOpen(null)}> <FaTimes /> </button>
                    <button type='button' className='prev' aria-label='Previous image' onClick={(event) => { event.stopPropagation(); step(-1) }}> <FaAngleLeft /> </button>
                    <button type='button' className='next' aria-label='Next image' onClick={(event) => { event.stopPropagation(); step(1) }}> <FaAngleRight /> </button>
                    <span className='count'> {open + 1} / {images.length} </span>
                </div>
            }
        </>
    )
}
export default Gallery
