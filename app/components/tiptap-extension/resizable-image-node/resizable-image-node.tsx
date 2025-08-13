import React, { useCallback, useRef, useState, useEffect } from 'react'
import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react'

export const ResizableImageNode: React.FC<NodeViewProps> = ({
  node,
  updateAttributes,
  selected,
}) => {
  const { src, alt, title, width, height } = node.attrs
  const [naturalWidth, setNaturalWidth] = useState<number>(0)
  const [naturalHeight, setNaturalHeight] = useState<number>(0)
  const [editingWidth, setEditingWidth] = useState<string>('')
  const [editingHeight, setEditingHeight] = useState<string>('')
  const [showInputs, setShowInputs] = useState(false)
  const [activeInput, setActiveInput] = useState<'width' | 'height' | null>(null)
  const imageRef = useRef<HTMLImageElement>(null)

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

  const resetSize = useCallback(() => {
    updateAttributes({
      width: naturalWidth,
      height: naturalHeight,
    })
  }, [naturalWidth, naturalHeight, updateAttributes])

  const handleWidthChange = useCallback((value: string) => {
    const newWidth = parseInt(value) || 0
    if (newWidth > 0 && naturalWidth && naturalHeight) {
      const aspectRatio = naturalHeight / naturalWidth
      const newHeight = Math.round(newWidth * aspectRatio)
      updateAttributes({
        width: newWidth,
        height: newHeight,
      })
    }
  }, [naturalWidth, naturalHeight, updateAttributes])

  const handleHeightChange = useCallback((value: string) => {
    const newHeight = parseInt(value) || 0
    if (newHeight > 0 && naturalWidth && naturalHeight) {
      const aspectRatio = naturalWidth / naturalHeight
      const newWidth = Math.round(newHeight * aspectRatio)
      updateAttributes({
        width: newWidth,
        height: newHeight,
      })
    }
  }, [naturalWidth, naturalHeight, updateAttributes])

  const startEditing = useCallback(() => {
    setEditingWidth(width?.toString() || '')
    setEditingHeight(height?.toString() || '')
    setShowInputs(true)
    setActiveInput(null)
  }, [width, height])

  const finishEditing = useCallback(() => {
    setShowInputs(false)
    setActiveInput(null)
    if (editingWidth && activeInput === 'width') {
      handleWidthChange(editingWidth)
    } else if (editingHeight && activeInput === 'height') {
      handleHeightChange(editingHeight)
    }
  }, [editingWidth, editingHeight, activeInput, handleWidthChange, handleHeightChange])

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      finishEditing()
    } else if (e.key === 'Escape') {
      setShowInputs(false)
    }
  }, [finishEditing])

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
          <div className="image-toolbar">
            {!showInputs ? (
              <>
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
                <button 
                  className="edit-dimensions-btn"
                  onClick={startEditing}
                  title="Edit dimensions"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                </button>
                <span className="dimensions-display" onClick={startEditing}>
                  {width} × {height}
                </span>
              </>
            ) : (
              <div className="dimension-inputs">
                <input
                  type="number"
                  value={editingWidth}
                  onChange={(e) => setEditingWidth(e.target.value)}
                  onFocus={() => setActiveInput('width')}
                  onBlur={() => {
                    if (activeInput === 'width' && editingWidth) {
                      handleWidthChange(editingWidth)
                    }
                    setActiveInput(null)
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Width"
                  className="dimension-input"
                  disabled={activeInput === 'height'}
                  autoFocus
                />
                <span>×</span>
                <input
                  type="number"
                  value={editingHeight}
                  onChange={(e) => setEditingHeight(e.target.value)}
                  onFocus={() => setActiveInput('height')}
                  onBlur={() => {
                    if (activeInput === 'height' && editingHeight) {
                      handleHeightChange(editingHeight)
                    }
                    setActiveInput(null)
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Height"
                  className="dimension-input"
                  disabled={activeInput === 'width'}
                />
                <button 
                  className="apply-btn"
                  onClick={finishEditing}
                  title="Apply changes"
                >
                  ✓
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </NodeViewWrapper>
  )
}
