import React, { useCallback, useRef, useState, useEffect } from 'react'
import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react'

interface ResizeHandle {
  direction: 'nw' | 'ne' | 'sw' | 'se' | 'n' | 's' | 'e' | 'w'
  className: string
}

const resizeHandles: ResizeHandle[] = [
  { direction: 'nw', className: 'resize-handle resize-handle-nw' },
  { direction: 'ne', className: 'resize-handle resize-handle-ne' },
  { direction: 'sw', className: 'resize-handle resize-handle-sw' },
  { direction: 'se', className: 'resize-handle resize-handle-se' },
  { direction: 'n', className: 'resize-handle resize-handle-n' },
  { direction: 's', className: 'resize-handle resize-handle-s' },
  { direction: 'e', className: 'resize-handle resize-handle-e' },
  { direction: 'w', className: 'resize-handle resize-handle-w' },
]

export const ResizableImageNode: React.FC<NodeViewProps> = ({
  node,
  updateAttributes,
  selected,
}) => {
  const { src, alt, title, width, height } = node.attrs
  const [isResizing, setIsResizing] = useState(false)
  const [naturalWidth, setNaturalWidth] = useState<number>(0)
  const [naturalHeight, setNaturalHeight] = useState<number>(0)
  const imageRef = useRef<HTMLImageElement>(null)
  const startPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 })
  const startDimensions = useRef<{ width: number; height: number }>({ width: 0, height: 0 })
  const activeHandle = useRef<ResizeHandle['direction'] | null>(null)

  // Load natural dimensions
  useEffect(() => {
    if (imageRef.current && imageRef.current.complete) {
      setNaturalWidth(imageRef.current.naturalWidth)
      setNaturalHeight(imageRef.current.naturalHeight)
    }
  }, [src])

  const handleImageLoad = useCallback(() => {
    if (imageRef.current) {
      setNaturalWidth(imageRef.current.naturalWidth)
      setNaturalHeight(imageRef.current.naturalHeight)
      
      // If no dimensions are set, use natural dimensions up to a max width
      if (!width && !height) {
        const maxWidth = 600 // Max width for images
        const aspectRatio = imageRef.current.naturalHeight / imageRef.current.naturalWidth
        
        if (imageRef.current.naturalWidth > maxWidth) {
          updateAttributes({
            width: maxWidth,
            height: Math.round(maxWidth * aspectRatio),
          })
        } else {
          updateAttributes({
            width: imageRef.current.naturalWidth,
            height: imageRef.current.naturalHeight,
          })
        }
      }
    }
  }, [width, height, updateAttributes])

  const handleMouseDown = useCallback((e: React.MouseEvent, handle: ResizeHandle['direction']) => {
    e.preventDefault()
    e.stopPropagation()
    
    if (!imageRef.current) return

    const rect = imageRef.current.getBoundingClientRect()
    startPos.current = { x: e.clientX, y: e.clientY }
    startDimensions.current = { 
      width: width || rect.width, 
      height: height || rect.height 
    }
    activeHandle.current = handle
    setIsResizing(true)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
  }, [width, height])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing || !activeHandle.current) return

    const deltaX = e.clientX - startPos.current.x
    const deltaY = e.clientY - startPos.current.y
    
    let newWidth = startDimensions.current.width
    let newHeight = startDimensions.current.height
    
    const aspectRatio = naturalHeight / naturalWidth

    switch (activeHandle.current) {
      case 'se':
        newWidth = Math.max(50, startDimensions.current.width + deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'sw':
        newWidth = Math.max(50, startDimensions.current.width - deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'ne':
        newWidth = Math.max(50, startDimensions.current.width + deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'nw':
        newWidth = Math.max(50, startDimensions.current.width - deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'e':
        newWidth = Math.max(50, startDimensions.current.width + deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'w':
        newWidth = Math.max(50, startDimensions.current.width - deltaX)
        newHeight = Math.max(50, newWidth * aspectRatio)
        break
      case 'n':
        newHeight = Math.max(50, startDimensions.current.height - deltaY)
        newWidth = Math.max(50, newHeight / aspectRatio)
        break
      case 's':
        newHeight = Math.max(50, startDimensions.current.height + deltaY)
        newWidth = Math.max(50, newHeight / aspectRatio)
        break
    }

    updateAttributes({
      width: Math.round(newWidth),
      height: Math.round(newHeight),
    })
  }, [isResizing, updateAttributes, naturalWidth, naturalHeight])

  const handleMouseUp = useCallback(() => {
    setIsResizing(false)
    activeHandle.current = null
    document.removeEventListener('mousemove', handleMouseMove)
    document.removeEventListener('mouseup', handleMouseUp)
  }, [handleMouseMove])

  const resetSize = useCallback(() => {
    updateAttributes({
      width: naturalWidth,
      height: naturalHeight,
    })
  }, [naturalWidth, naturalHeight, updateAttributes])

  return (
    <NodeViewWrapper className={`resizable-image-wrapper ${selected ? 'selected' : ''}`}>
      <div className="resizable-image-container">
        <img
          ref={imageRef}
          src={src}
          alt={alt}
          title={title}
          width={width}
          height={height}
          onLoad={handleImageLoad}
          className="resizable-image"
          draggable={false}
        />
        
        {selected && (
          <>
            {resizeHandles.map((handle) => (
              <div
                key={handle.direction}
                className={handle.className}
                onMouseDown={(e) => handleMouseDown(e, handle.direction)}
              />
            ))}
            
            <div className="image-toolbar">
              <button 
                className="reset-size-btn"
                onClick={resetSize}
                title="Reset to original size"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
              <span className="dimensions-display">
                {width} × {height}
              </span>
            </div>
          </>
        )}
      </div>
    </NodeViewWrapper>
  )
}
