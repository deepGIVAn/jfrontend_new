"use client"

import * as React from "react"
import { type Editor } from "@tiptap/react"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

// --- Icons ---
import { ResizeIcon } from "@/components/tiptap-icons/resize-icon"

// --- UI Primitives ---
import type { ButtonProps } from "@/components/tiptap-ui-primitive/button"
import { Button } from "@/components/tiptap-ui-primitive/button"

export interface ResizableImageButtonProps extends ButtonProps {
  editor?: Editor | null
  text?: string
}

export function useResizableImageButton(
  editor: Editor | null,
  disabled: boolean = false
) {
  const handleInsertImage = React.useCallback(() => {
    if (!editor || disabled) return false
    
    // Create file input element
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    
    input.onchange = (event) => {
      const target = event.target as HTMLInputElement
      const file = target.files?.[0]
      
      if (file) {
        // Create a temporary URL for the image
        const reader = new FileReader()
        reader.onload = (e) => {
          const result = e.target?.result as string
          if (result) {
            // Insert resizable image
            editor.chain().focus().setImage({ 
              src: result,
              alt: file.name,
              title: file.name
            }).run()
          }
        }
        reader.readAsDataURL(file)
      }
    }
    
    input.click()
    return true
  }, [editor, disabled])

  return {
    handleInsertImage,
  }
}

export const ResizableImageButton = React.forwardRef<
  HTMLButtonElement,
  ResizableImageButtonProps
>(
  (
    {
      editor: providedEditor,
      text,
      className = "",
      disabled,
      onClick,
      children,
      ...buttonProps
    },
    ref
  ) => {
    const editor = useTiptapEditor(providedEditor)
    const { handleInsertImage } = useResizableImageButton(editor, disabled)

    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(e)

        if (!e.defaultPrevented && !disabled) {
          handleInsertImage()
        }
      },
      [onClick, disabled, handleInsertImage]
    )

    if (!editor || !editor.isEditable) {
      return null
    }

    return (
      <Button
        ref={ref}
        type="button"
        className={className.trim()}
        data-style="ghost"
        role="button"
        tabIndex={-1}
        aria-label="Add resizable image"
        tooltip="Add resizable image"
        onClick={handleClick}
        {...buttonProps}
      >
        {children || (
          <>
            <ResizeIcon className="tiptap-button-icon" />
            {text && <span className="tiptap-button-text">{text}</span>}
          </>
        )}
      </Button>
    )
  }
)

ResizableImageButton.displayName = "ResizableImageButton"

export default ResizableImageButton
