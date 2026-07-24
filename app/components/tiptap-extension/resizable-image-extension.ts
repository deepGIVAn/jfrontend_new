import { Node, mergeAttributes } from '@tiptap/core'
import { ReactNodeViewRenderer } from '@tiptap/react'
import { ResizableImageNode } from './resizable-image-node'

export interface ResizableImageOptions {
  inline: boolean
  allowBase64: boolean
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    resizableImage: {
      /**
       * Add an image
       */
      setImage: (options: {
        src: string
        alt?: string
        title?: string
        width?: number | string
        height?: number | string
        href?: string
        target?: string
        rel?: string
      }) => ReturnType
    }
  }
}

export const ResizableImage = Node.create<ResizableImageOptions>({
  name: 'resizableImage',

  addOptions() {
    return {
      inline: false,
      allowBase64: false,
      HTMLAttributes: {},
    }
  },

  inline() {
    return this.options.inline
  },

  group() {
    return this.options.inline ? 'inline' : 'block'
  },

  draggable: true,

  addAttributes() {
    return {
      src: {
        default: null,
      },
      alt: {
        default: null,
      },
      title: {
        default: null,
      },
      width: {
        default: null,
        parseHTML: element => {
          const width = element.getAttribute('width') || element.style.width
          return width ? parseInt(width) : null
        },
        renderHTML: attributes => {
          if (!attributes.width) {
            return {}
          }

          return {
            width: attributes.width,
            style: `width: ${attributes.width}px`,
          }
        },
      },
      height: {
        default: null,
        parseHTML: element => {
          const height = element.getAttribute('height') || element.style.height
          return height ? parseInt(height) : null
        },
        renderHTML: attributes => {
          if (!attributes.height) {
            return {}
          }

          return {
            height: attributes.height,
            style: `${attributes.style || ''}${attributes.style ? '; ' : ''}height: ${attributes.height}px`,
          }
        },
      },
      align: {
        default: 'left',
        parseHTML: element => element.getAttribute('data-align') || 'left',
        renderHTML: attributes => {
          return {
            'data-align': attributes.align,
            class: `align-${attributes.align}`,
          }
        },
      },
      href: {
        default: null,
        parseHTML: element => element.getAttribute('href') || element.closest('a')?.getAttribute('href') || null,
      },
      target: {
        default: null,
        parseHTML: element => element.getAttribute('target') || element.closest('a')?.getAttribute('target') || null,
      },
      rel: {
        default: null,
        parseHTML: element => element.getAttribute('rel') || element.closest('a')?.getAttribute('rel') || null,
      },
    }
  },

  parseHTML() {
    return [
      {
        tag: 'a[href] img',
        getAttrs: dom => {
          const img = dom as HTMLImageElement
          const a = img.closest('a')
          return {
            src: img.getAttribute('src'),
            alt: img.getAttribute('alt'),
            title: img.getAttribute('title'),
            href: a?.getAttribute('href') || null,
            target: a?.getAttribute('target') || null,
            rel: a?.getAttribute('rel') || null,
          }
        },
      },
      {
        tag: this.options.allowBase64
          ? 'img[src]'
          : 'img[src]:not([src^="data:"])',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    const { href, target, rel, ...imgAttributes } = HTMLAttributes

    if (href) {
      return [
        'a',
        {
          href,
          target: target || '_blank',
          rel: rel || 'noopener noreferrer',
        },
        ['img', mergeAttributes(this.options.HTMLAttributes, imgAttributes)],
      ]
    }

    return ['img', mergeAttributes(this.options.HTMLAttributes, imgAttributes)]
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageNode)
  },

  addCommands() {
    return {
      setImage:
        (options) =>
        ({ commands }) => {
          return commands.insertContent({
            type: this.name,
            attrs: options,
          })
        },
    }
  },
})
