"use client"

import * as React from "react"
import { type Editor } from "@tiptap/react"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

// --- Icons ---
import { TableIcon } from "@/components/tiptap-icons/table-icon"

// --- UI Primitives ---
import type { ButtonProps } from "@/components/tiptap-ui-primitive/button"
import { Button } from "@/components/tiptap-ui-primitive/button"

export interface TableButtonProps extends ButtonProps {
  editor?: Editor | null
  rows?: number
  cols?: number
}

export function useTableButton(
  editor: Editor | null,
  disabled: boolean = false,
  rows: number = 3,
  cols: number = 3
) {
  const insertTable = React.useCallback(() => {
    if (!editor || disabled) return false
    
    editor.chain().focus().insertTable({ rows, cols, withHeaderRow: true }).run()
    return true
  }, [editor, disabled, rows, cols])

  const canInsertTable = editor?.can().insertTable({ rows, cols, withHeaderRow: true }) ?? false

  return {
    insertTable,
    canInsertTable,
  }
}

export const TableButton = React.forwardRef<
  HTMLButtonElement,
  TableButtonProps
>(
  (
    {
      editor: providedEditor,
      rows = 3,
      cols = 3,
      className = "",
      disabled,
      onClick,
      children,
      ...buttonProps
    },
    ref
  ) => {
    const editor = useTiptapEditor(providedEditor)
    const { insertTable, canInsertTable } = useTableButton(editor, disabled, rows, cols)

    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement>) => {
        onClick?.(e)

        if (!e.defaultPrevented && !disabled) {
          insertTable()
        }
      },
      [onClick, disabled, insertTable]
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
        aria-label="Insert table"
        tooltip="Insert table"
        onClick={handleClick}
        disabled={disabled || !canInsertTable}
        {...buttonProps}
      >
        {children || <TableIcon className="tiptap-button-icon" />}
      </Button>
    )
  }
)

TableButton.displayName = "TableButton"

export default TableButton
