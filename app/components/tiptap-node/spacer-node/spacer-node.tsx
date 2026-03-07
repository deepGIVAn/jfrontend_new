import * as React from "react"
import { NodeViewWrapper } from "@tiptap/react"
import "./spacer-node.scss"

export const SpacerNode = () => {
  return (
    <NodeViewWrapper className="spacer-node-wrapper">
      <div className="spacer-node">
        <span className="spacer-node-label">Spacer (30px)</span>
      </div>
    </NodeViewWrapper>
  )
}

export default SpacerNode
