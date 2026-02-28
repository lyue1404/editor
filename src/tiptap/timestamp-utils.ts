import { Editor } from '@tiptap/core';

/**
 * 视频解析后批量插入时间戳
 * @param editor TipTap 编辑器实例
 * @param timestamps 时间戳数组,单位:秒
 * @example
 * const timestamps = [5, 15, 30, 45, 60];
 * insertTimestampsFromVideo(editor, timestamps);
 */
export function insertTimestampsFromVideo(editor: Editor | null, timestamps: number[]): void {
  if (!editor) return;

  // 使用循环逐个插入时间戳,避免复杂的类型推断
  timestamps.forEach((seconds, index) => {
    editor?.commands.insertTimestamp(seconds);

    // 如果不是最后一个,插入空格
    if (index < timestamps.length - 1) {
      editor?.commands.insertContent(' ');
    }
  });
}

/**
 * 解析视频时间戳标记
 * @param timestamps 时间戳数组,可以包含秒数或格式化的时间字符串
 * @example
 * const timestamps = [5, '0:15', '1:30'];
 * parseTimestamps(timestamps); // 返回 [5, 15, 90]
 */
export function parseTimestamps(timestamps: (number | string)[]): number[] {
  return timestamps.map((ts) => {
    if (typeof ts === 'number') {
      return ts;
    }
    // 解析时间字符串格式 "MM:SS" 或 "HH:MM:SS"
    const parts = ts.split(':').map(Number);
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 0;
  });
}

/**
 * 从视频解析结果生成带时间戳的内容
 * @param editor TipTap 编辑器实例
 * @param segments 视频分段数组
 * @example
 * const segments = [
 *   { start: 0, end: 15, text: "Introduction" },
 *   { start: 15, end: 30, text: "Main content" },
 * ];
 * insertVideoSegments(editor, segments);
 */
export function insertVideoSegments(
  editor: Editor | null,
  segments: Array<{ start: number; end: number; text: string }>
): void {
  if (!editor) return;

  // 逐段插入,避免复杂的类型推断
  segments.forEach((segment, index) => {
    if (index > 0) {
      // 插入段落分隔
      editor?.commands.setParagraph();
    }

    editor?.commands.insertTimestamp(segment.start);
    editor?.commands.insertContent(` ${segment.text}`);
  });
}

/**
 * 监听视频跳转事件
 * @param callback 当时间戳被点击时的回调函数
 * @example
 * const unsubscribe = listenVideoSeek((seconds) => {
 *   videoPlayerRef.current?.seekTo(seconds);
 * });
 * // 组件卸载时调用 unsubscribe()
 */
export function listenVideoSeek(callback: (seconds: number) => void): () => void {
  const handleSeek = (event: CustomEvent) => {
    const { seconds } = event.detail;
    callback(seconds);
  };

  window.addEventListener('video-seek', handleSeek as EventListener);

  return () => {
    window.removeEventListener('video-seek', handleSeek as EventListener);
  };
}

/**
 * 获取编辑器中所有时间戳
 * @param editor TipTap 编辑器实例
 * @returns 时间戳数组,包含位置和秒数
 */
export function getAllTimestamps(editor: Editor | null): Array<{ pos: number; seconds: number }> {
  if (!editor) return [];

  const timestamps: Array<{ pos: number; seconds: number }> = [];
  const { doc } = editor.state;

  doc.descendants((node, pos) => {
    if (node.type.name === 'timestamp') {
      timestamps.push({
        pos,
        seconds: node.attrs.seconds,
      });
    }
  });

  return timestamps;
}

/**
 * 删除指定位置的时间戳
 * @param editor TipTap 编辑器实例
 * @param seconds 时间戳的秒数
 */
export function deleteTimestamp(editor: Editor | null, seconds: number): void {
  if (!editor) return;

  const { doc } = editor.state;
  doc.descendants((node, pos) => {
    if (node.type.name === 'timestamp' && node.attrs.seconds === seconds) {
      editor.view.dispatch(editor.view.state.tr.delete(pos, pos + node.nodeSize));
      return false; // 停止遍历
    }
  });
}
