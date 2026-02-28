import { Mark, mergeAttributes } from '@tiptap/core';
import { TextStyle } from './textStyle';

export const Color = Mark.create({
  name: 'color',

  addOptions() {
    return {
      types: ['textStyle'],
    };
  },

  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: element => element.style.color.replace(/['"]/g, ''),
        renderHTML: attributes => {
          if (!attributes.color) {
            return {};
          }

          return {
            style: `color: ${attributes.color}`,
          };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[style*="color"]',
        getAttrs: element => {
          const colorStyle = (element as HTMLElement).style.color;
          return {
            color: colorStyle,
          };
        },
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes(HTMLAttributes), 0];
  },

  addCommands() {
    return {
      setColor:
        (color: string) =>
        ({ commands }) => {
          return commands.setMark('color', { color });
        },
      unsetColor:
        () =>
        ({ commands }) => {
          return commands.unsetMark('color');
        },
    };
  },
});
