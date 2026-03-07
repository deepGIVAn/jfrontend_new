import * as React from "react"
import { type Editor } from "@tiptap/react"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

// --- Icons ---
import { ResizeIcon } from "@/components/tiptap-icons/resize-icon"

// --- UI Primitives ---
import { Button } from "@/components/tiptap-ui-primitive/button"

export interface SpacerButtonProps {
  /**
   * Optional editor instance. If not provided, will use editor from context
   */
  editor?: Editor | null
}

export const SpacerButton = React.forwardRef<HTMLButtonElement, SpacerButtonProps>(
  ({ editor: providedEditor, ...props }, ref) => {
    const editor = useTiptapEditor(providedEditor)

    const handleClick = React.useCallback(
      (e: React.MouseEvent) => {
        if (editor) {
          editor.chain().focus().setSpacer().run()
        }
      },
      [editor]
    )

    const handleMouseDown = React.useCallback((e: React.MouseEvent) => {
      e.preventDefault()
    }, [])

    if (!editor || !editor.isEditable) {
      return null
    }

    return (
      <Button
        type="button"
        data-style="ghost"
        tooltip="Add Spacer (30px)"
        tabIndex={-1}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        ref={ref}
        {...props}
      >
        <ResizeIcon className="tiptap-button-icon" />
      </Button>
    )
  }
)

SpacerButton.displayName = "SpacerButton"

export default SpacerButton
