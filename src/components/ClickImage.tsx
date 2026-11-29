import React, { useEffect, useState } from 'react'
import './ClickImage.scss'

type ClickImageProps = {
    src: string,
    alt: string
}

/** An image that opens larger in an overlay. Click, Enter or Space opens it; click or Escape closes it. */
const ClickImage: React.FC<ClickImageProps> = (
    { src, alt }
) => {
    const [full, setFull] = useState(false)

    useEffect(() => {
        if (!full) return
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape') setFull(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [full])

    return (
    <>
        <img className='clickImage' src={src} alt={alt} loading='lazy' decoding='async'
            tabIndex={0} role='button'
            onClick={() => setFull(true)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    setFull(true)
                }
            }}/>
        { full && 
            <div className='fullImage' onClick={() => setFull(false)}>
                <img src={src} alt={alt}/>
            </div>
        }
    </>
    )
}
export default ClickImage
