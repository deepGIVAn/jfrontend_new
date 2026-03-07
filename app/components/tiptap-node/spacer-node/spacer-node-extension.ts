import { mergeAttributes, Node } from "@tiptap/react"
import { ReactNodeViewRenderer } from "@tiptap/react"
import { SpacerNode as SpacerNodeComponent } from "./spacer-node"

declare module "@tiptap/react" {
  interface Commands<ReturnType> {
    spacer: {
      /**
       * Add a spacer node
       */
      setSpacer: () => ReturnType
    }
  }
}

export const SpacerNode = Node.create({
  name: "spacer",

  group: "block",

  draggable: true,

  selectable: true,

  atom: true,

  parseHTML() {
    return [
      {
        tag: 'div[data-type="spacer"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", mergeAttributes(HTMLAttributes, { "data-type": "spacer" })]
  },

  addNodeView() {
    return ReactNodeViewRenderer(SpacerNodeComponent)
  },

  addCommands() {
    return {
      setSpacer:
        () =>
        ({ chain }) => {
          return chain()
            .insertContent({
              type: this.name,
            })
            .createParagraphNear()
            .focus()
            .run()
        },
    }
  },
})

export default SpacerNode
