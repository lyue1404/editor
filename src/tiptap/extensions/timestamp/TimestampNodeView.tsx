import React from 'react';
import { NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import { formatTime } from './timestamp';
import './timestamp.scss';

export const TimestampNodeView: React.FC<NodeViewProps> = ({ node, getPos, editor }) => {
  const seconds = node.attrs.seconds as number;
  const label = node.attrs.label as string;
  const displayLabel = label || formatTime(seconds);

  const handleClick = () => {
    // 触发视频定位事件
    const event = new CustomEvent('video-seek', {
      detail: { seconds },
    });
    window.dispatchEvent(event);

    // 同时调用配置的回调
    const onSeek = (editor as any).options.extensions.find(
      (ext: any) => ext.name === 'timestamp'
    )?.options?.onSeek;
    if (onSeek) {
      onSeek(seconds);
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (getPos) {
      const pos = getPos();
      editor.view.dispatch(
        editor.view.state.tr.delete(pos, pos + node.nodeSize)
      );
    }
  };

  return (
    <NodeViewWrapper
      as="span"
      className="timestamp-node-wrapper"
      contentEditable={false}
    >
      <span
        className="timestamp-badge"
        onClick={handleClick}
        title="点击跳转到视频对应位置"
      >
        <span className="timestamp-icon">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
        </span>
        <span className="timestamp-text">{displayLabel}</span>
        <span className="timestamp-delete" onClick={handleDelete} title="删除时间戳">
          <svg
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </span>
      </span>
    </NodeViewWrapper>
  );
};
