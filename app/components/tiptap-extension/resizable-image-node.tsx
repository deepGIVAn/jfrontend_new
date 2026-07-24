import React, { useCallback, useRef, useState, useEffect } from 'react'
import { NodeViewWrapper, type NodeViewProps } from '@tiptap/react'
import { LinkIcon } from '@/components/tiptap-icons/link-icon'
import { ExternalLinkIcon } from '@/components/tiptap-icons/external-link-icon'
import { TrashIcon } from '@/components/tiptap-icons/trash-icon'
import { CornerDownLeftIcon } from '@/components/tiptap-icons/corner-down-left-icon'
import { sanitizeUrl } from '@/lib/tiptap-utils'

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
  const { src, alt, title, width, height, href, target } = node.attrs
  const [isResizing, setIsResizing] = useState(false)
  const [isEditingDimensions, setIsEditingDimensions] = useState(false)
  const [editWidth, setEditWidth] = useState<string>('')
  const [isEditingLink, setIsEditingLink] = useState(false)
  const [editHref, setEditHref] = useState<string>('')
  const [openInNewTab, setOpenInNewTab] = useState<boolean>(true)
  const [naturalWidth, setNaturalWidth] = useState<number>(0)
  const [naturalHeight, setNaturalHeight] = useState<number>(0)
  const imageRef = useRef<HTMLImageElement>(null)
  const widthInputRef = useRef<HTMLInputElement>(null)
  const linkInputRef = useRef<HTMLInputElement>(null)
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

  const startEditingDimensions = useCallback(() => {
    setEditWidth(width?.toString() || '')
    setIsEditingDimensions(true)
    setIsEditingLink(false)
    // Focus the width input after state update
    setTimeout(() => {
      if (widthInputRef.current) {
        widthInputRef.current.focus()
        widthInputRef.current.select()
      }
    }, 0)
  }, [width])

  const applyDimensions = useCallback(() => {
    const newWidth = parseInt(editWidth)
    
    if (!isNaN(newWidth) && newWidth > 0 && naturalWidth > 0 && naturalHeight > 0) {
      // Calculate height maintaining aspect ratio
      const aspectRatio = naturalHeight / naturalWidth
      const newHeight = Math.round(newWidth * aspectRatio)
      
      updateAttributes({
        width: newWidth,
        height: newHeight,
      })
    }
    setIsEditingDimensions(false)
  }, [editWidth, updateAttributes, naturalWidth, naturalHeight])

  const cancelEditingDimensions = useCallback(() => {
    setIsEditingDimensions(false)
    setEditWidth('')
  }, [])

  const startEditingLink = useCallback(() => {
    setEditHref(href || '')
    setOpenInNewTab(target !== '_self')
    setIsEditingLink(true)
    setIsEditingDimensions(false)
    setTimeout(() => {
      if (linkInputRef.current) {
        linkInputRef.current.focus()
        linkInputRef.current.select()
      }
    }, 0)
  }, [href, target])

  const applyLink = useCallback(() => {
    if (editHref && editHref.trim()) {
      let url = editHref.trim()
      if (!/^https?:\/\//i.test(url) && !/^\//.test(url) && !/^#/.test(url)) {
        url = `https://${url}`
      }
      updateAttributes({
        href: url,
        target: openInNewTab ? '_blank' : '_self',
        rel: openInNewTab ? 'noopener noreferrer' : null,
      })
    } else {
      updateAttributes({
        href: null,
        target: null,
        rel: null,
      })
    }
    setIsEditingLink(false)
  }, [editHref, openInNewTab, updateAttributes])

  const removeLink = useCallback(() => {
    updateAttributes({
      href: null,
      target: null,
      rel: null,
    })
    setEditHref('')
    setIsEditingLink(false)
  }, [updateAttributes])

  const handleOpenExternalLink = useCallback(() => {
    if (href) {
      const safeUrl = sanitizeUrl(href, window.location.href)
      if (safeUrl !== '#') {
        window.open(safeUrl, '_blank', 'noopener,noreferrer')
      }
    }
  }, [href])

  const setAlign = useCallback((alignment: 'left' | 'center' | 'right') => {
    updateAttributes({ align: alignment })
  }, [updateAttributes])

  return (
    <NodeViewWrapper 
      className={`resizable-image-wrapper ${selected ? 'selected' : ''} align-${node.attrs.align || 'left'}`}
    >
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
        
        {href && (
          <div className="image-link-badge" title={`Hyperlinked: ${href}`}>
            <LinkIcon className="tiptap-button-icon" />
          </div>
        )}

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
              {isEditingLink ? (
                <div className="image-link-inputs">
                  <input
                    ref={linkInputRef}
                    type="url"
                    className="image-link-input"
                    value={editHref}
                    onChange={(e) => setEditHref(e.target.value)}
                    placeholder="Paste link URL..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') applyLink()
                      if (e.key === 'Escape') setIsEditingLink(false)
                    }}
                  />
                  <button
                    type="button"
                    className={`toolbar-btn ${openInNewTab ? 'active' : ''}`}
                    onClick={() => setOpenInNewTab(!openInNewTab)}
                    title={openInNewTab ? "Open in new tab (_blank)" : "Open in current tab (_self)"}
                  >
                    <ExternalLinkIcon className="tiptap-button-icon" />
                  </button>
                  <button
                    type="button"
                    className="apply-btn"
                    onClick={applyLink}
                    title="Apply Link"
                  >
                    <CornerDownLeftIcon className="tiptap-button-icon" />
                  </button>
                </div>
              ) : (
                <>
                  <div className="align-buttons">
                    <button 
                      type="button"
                      className={`toolbar-btn ${node.attrs.align === 'left' ? 'active' : ''}`}
                      onClick={() => setAlign('left')}
                      title="Align Left"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 6H3M15 12H3M17 18H3" />
                      </svg>
                    </button>
                    <button 
                      type="button"
                      className={`toolbar-btn ${node.attrs.align === 'center' ? 'active' : ''}`}
                      onClick={() => setAlign('center')}
                      title="Align Center"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6H6M21 12H3M18 18H6" />
                      </svg>
                    </button>
                    <button 
                      type="button"
                      className={`toolbar-btn ${node.attrs.align === 'right' ? 'active' : ''}`}
                      onClick={() => setAlign('right')}
                      title="Align Right"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 6H3M21 12H9M21 18H7" />
                      </svg>
                    </button>
                  </div>

                  <div className="toolbar-separator" />

                  <button 
                    type="button"
                    className="reset-size-btn"
                    onClick={resetSize}
                    title="Reset to original size"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                      <path d="M3 3v5h5" />
                    </svg>
                  </button>
                  
                  {!isEditingDimensions ? (
                    <>
                      <button 
                        type="button"
                        className="edit-dimensions-btn"
                        onClick={startEditingDimensions}
                        title="Edit dimensions"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                          <path d="m18.5 2.5 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                      </button>
                      <span className="dimensions-display" onClick={startEditingDimensions}>
                        {width} × {height}
                      </span>
                    </>
                  ) : (
                    <div className="dimension-inputs">
                      <input
                        ref={widthInputRef}
                        type="number"
                        className="dimension-input"
                        value={editWidth}
                        onChange={(e) => setEditWidth(e.target.value)}
                        placeholder="Width"
                        min="1"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') applyDimensions()
                          if (e.key === 'Escape') cancelEditingDimensions()
                        }}
                      />
                      <span>×</span>
                      <span className="calculated-height">
                        {editWidth && !isNaN(parseInt(editWidth)) && naturalWidth > 0 && naturalHeight > 0
                          ? Math.round((parseInt(editWidth) * naturalHeight) / naturalWidth)
                          : height || '---'}
                      </span>
                      <button 
                        type="button"
                        className="apply-btn"
                        onClick={applyDimensions}
                        title="Apply dimensions"
                      >
                        ✓
                      </button>
                    </div>
                  )}

                  <div className="toolbar-separator" />

                  <button
                    type="button"
                    className={`toolbar-btn ${href ? 'active' : ''}`}
                    onClick={startEditingLink}
                    title={href ? `Edit link (${href})` : "Add link to image"}
                  >
                    <LinkIcon className="tiptap-button-icon" />
                  </button>

                  {href && (
                    <>
                      <button
                        type="button"
                        className="toolbar-btn"
                        onClick={handleOpenExternalLink}
                        title="Open link in new tab"
                      >
                        <ExternalLinkIcon className="tiptap-button-icon" />
                      </button>
                      <button
                        type="button"
                        className="toolbar-btn remove-link-btn"
                        onClick={removeLink}
                        title="Remove link"
                      >
                        <TrashIcon className="tiptap-button-icon" />
                      </button>
                    </>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </NodeViewWrapper>
  )
}

