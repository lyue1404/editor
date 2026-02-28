import { Extension, mergeAttributes } from '@tiptap/core';

export const TextAlign = Extension.create({
  name: 'textAlign',

  addOptions() {
    return {
      types: ['heading', 'paragraph'],
      alignments: ['left', 'center', 'right', 'justify'],
      defaultAlignment: 'left',
    };
  },

  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          textAlign: {
            default: this.options.defaultAlignment,
            parseHTML: element => element.style.textAlign || this.options.defaultAlignment,
            renderHTML: attributes => {
              if (!attributes.textAlign) {
                return {};
              }

              return {
                style: `text-align: ${attributes.textAlign}`,
              };
            },
          },
        },
      },
    ];
  },

  addCommands() {
    return {
      setTextAlign:
        (alignment: string) =>
        ({ commands, chain }) => {
          if (!this.options.alignments.includes(alignment)) {
            return false;
          }

          return this.options.types.every(type => {
            return chain().updateAttributes(type, { textAlign: alignment }).run();
          });
        },
      unsetTextAlign:
        () =>
        ({ commands }) => {
          return this.options.types.every(type => {
            return commands.resetAttributes(type, 'textAlign');
          });
        },
    };
  },
});
