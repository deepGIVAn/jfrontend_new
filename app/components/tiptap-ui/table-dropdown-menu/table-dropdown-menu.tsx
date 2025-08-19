"use client"

import * as React from "react"
import { type Editor } from "@tiptap/react"

// --- Hooks ---
import { useTiptapEditor } from "@/hooks/use-tiptap-editor"

// --- UI Primitives ---
import type { ButtonProps } from "@/components/tiptap-ui-primitive/button"
import { Button } from "@/components/tiptap-ui-primitive/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/tiptap-ui-primitive/dropdown-menu"

// --- Icons ---
import { TableIcon } from "@/components/tiptap-icons/table-icon"
import { ChevronDownIcon } from "@/components/tiptap-icons/chevron-down-icon"

export interface TableDropdownMenuProps extends ButtonProps {
  editor?: Editor | null
}

const tableActions = [
  {
    label: "Insert table",
    action: "insertTable",
    params: { rows: 3, cols: 3, withHeaderRow: true },
    icon: "📋",
  },
  {
    label: "Add column before",
    action: "addColumnBefore",
    icon: "⬅️",
  },
  {
    label: "Add column after", 
    action: "addColumnAfter",
    icon: "➡️",
  },
  {
    label: "Delete column",
    action: "deleteColumn",
    icon: "🗑️",
  },
  {
    label: "Add row before",
    action: "addRowBefore",
    icon: "⬆️", 
  },
  {
    label: "Add row after",
    action: "addRowAfter",
    icon: "⬇️",
  },
  {
    label: "Delete row",
    action: "deleteRow",
    icon: "🗑️",
  },
  {
    label: "Delete table",
    action: "deleteTable",
    icon: "❌",
  },
]

export function useTableDropdownMenu(editor: Editor | null) {
  const executeAction = React.useCallback(
    (action: string, params?: any) => {
      if (!editor) return

      switch (action) {
        case "insertTable":
          editor.chain().focus().insertTable(params).run()
          break
        case "addColumnBefore":
          editor.chain().focus().addColumnBefore().run()
          break
        case "addColumnAfter":
          editor.chain().focus().addColumnAfter().run()
          break
        case "deleteColumn":
          editor.chain().focus().deleteColumn().run()
          break
        case "addRowBefore":
          editor.chain().focus().addRowBefore().run()
          break
        case "addRowAfter":
          editor.chain().focus().addRowAfter().run()
          break
        case "deleteRow":
          editor.chain().focus().deleteRow().run()
          break
        case "deleteTable":
          editor.chain().focus().deleteTable().run()
          break
      }
    },
    [editor]
  )

  const isInTable = editor?.isActive("table") ?? false

  return {
    executeAction,
    isInTable,
  }
}

export const TableDropdownMenu = React.forwardRef<
  HTMLButtonElement,
  TableDropdownMenuProps
>(
  (
    {
      editor: providedEditor,
      className = "",
      disabled,
      children,
      ...buttonProps
    },
    ref
  ) => {
    const editor = useTiptapEditor(providedEditor)
    const { executeAction, isInTable } = useTableDropdownMenu(editor)

    if (!editor || !editor.isEditable) {
      return null
    }

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={ref}
            type="button"
            className={className.trim()}
            data-style="ghost"
            role="button"
            tabIndex={-1}
            aria-label="Table options"
            tooltip="Table options"
            disabled={disabled}
            {...buttonProps}
          >
            {children || (
              <>
                <TableIcon className="tiptap-button-icon" />
                <ChevronDownIcon className="tiptap-button-icon" />
              </>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" side="bottom">
          {tableActions.map((action, index) => {
            const isInsertAction = action.action === "insertTable"
            const shouldShow = isInsertAction ? !isInTable : isInTable
            
            if (!shouldShow) return null

            const showSeparator = isInTable && (
              (action.action === "addColumnBefore" && index > 0) ||
              (action.action === "addRowBefore" && index > 0) ||
              (action.action === "deleteTable" && index > 0)
            )

            return (
              <React.Fragment key={action.action}>
                {showSeparator && <DropdownMenuSeparator />}
                <DropdownMenuItem
                  onClick={() => executeAction(action.action, action.params)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span style={{ fontSize: "14px", width: "16px" }}>{action.icon}</span>
                  <span>{action.label}</span>
                </DropdownMenuItem>
              </React.Fragment>
            )
          })}
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }
)

TableDropdownMenu.displayName = "TableDropdownMenu"

export default TableDropdownMenu
