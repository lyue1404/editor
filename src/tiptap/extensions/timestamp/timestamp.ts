import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { TimestampNodeView } from './TimestampNodeView';

// 声明全局类型扩展
declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    timestamp: {
      /**
       * Insert a timestamp node
       */
      insertTimestamp: (seconds: number, label?: string) => ReturnType;
    };
  }
}

export interface TimestampOptions {
  HTMLAttributes: Record<string, any>;
  onSeek?: (seconds: number) => void;
}

export const Timestamp = Node.create<TimestampOptions>({
  name: 'timestamp',

  group: 'inline',

  inline: true,

  atom: true,

  addOptions() {
    return {
      HTMLAttributes: {},
      onSeek: undefined,
    };
  },

  addAttributes() {
    return {
      seconds: {
        default: 0,
        parseHTML: (element: HTMLElement) => parseFloat(element.getAttribute('data-seconds') || '0'),
        renderHTML: (attributes: any) => {
          return { 'data-seconds': attributes.seconds };
        },
      },
      label: {
        default: '',
        parseHTML: (element: HTMLElement) => element.getAttribute('data-label') || '',
        renderHTML: (attributes: any) => {
          if (!attributes.label) {
            return {};
          }
          return { 'data-label': attributes.label };
        },
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-type="timestamp"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }: any) {
    return [
      'span',
      mergeAttributes(
        {
          'data-type': 'timestamp',
          class: 'timestamp-node',
          contenteditable: 'false',
        },
        this.options.HTMLAttributes,
        HTMLAttributes,
      ),
    ];
  },

  addCommands() {
    return {
      insertTimestamp:
        (seconds: number, label?: string) =>
        ({ commands }: any) => {
          return commands.insertContent({
            type: this.name,
            attrs: {
              seconds,
              label: label || formatTime(seconds),
            },
          });
        },
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(TimestampNodeView, {
      contentEditable: false,
    });
  },

  // Markdown 序列化和反序列化支持
  addStorage() {
    return {
      markdown: {
        serialize: (state: any, node: any) => {
          const seconds = node.attrs.seconds;
          const label = node.attrs.label || formatTime(seconds);
          state.write(`[${label}]`);
        },
        parse: {
          setup: (markdownit: any) => {
            // 定义自定义渲染器,将 token 渲染为 HTML
            markdownit.renderer.rules.timestamp = (tokens: any, idx: any) => {
              const token = tokens[idx];
              const seconds = token.attrGet('seconds') || 0;
              const label = token.attrGet('label') || formatTime(seconds);
              return `<span data-type="timestamp" data-seconds="${seconds}" data-label="${label}" class="timestamp-node" contenteditable="false">${label}</span>`;
            };

            // 匹配格式: [MM:SS] 或 [HH:MM:SS] 或带文本描述的 [MM:SS - 文本]
            markdownit.inline.ruler.push('timestamp', (state: any, silent: any) => {
              const regex = /\[(\d{1,2}):(\d{2})(?::(\d{2}))?(?:\s*-\s*([^\]]+))?\]/;
              const match = state.src.slice(state.pos).match(regex);

              if (!match) {
                return false;
              }

              if (silent) {
                state.pos += match[0].length;
                return true;
              }

              const fullMatch = match[0];
              const hours = match[3] ? parseInt(match[1], 10) : 0;
              const minutes = match[3] ? parseInt(match[2], 10) : parseInt(match[1], 10);
              const seconds = match[3] ? parseInt(match[3], 10) : parseInt(match[2], 10);
              const description = match[4] ? match[4].trim() : null;

              const totalSeconds = hours * 3600 + minutes * 60 + seconds;
              const label = description || formatTime(totalSeconds);

              // 创建时间戳 token
              const token = state.push('timestamp', '', 0);
              token.attrSet('seconds', totalSeconds.toString());
              token.attrSet('label', label);

              state.pos += fullMatch.length;
              return true;
            });
          },
        },
      },
    };
  },
});

export function formatTime(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

