import React, { useEffect, useRef } from 'react';
import { Editor } from '@tiptap/react';
import { insertTimestampsFromVideo, insertVideoSegments, listenVideoSeek } from './timestamp-utils';

interface VideoTimestampExampleProps {
  editor: Editor | null;
}

export const VideoTimestampExample: React.FC<VideoTimestampExampleProps> = ({ editor }) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // 监听时间戳点击事件
    const unsubscribe = listenVideoSeek((seconds) => {
      if (videoRef.current) {
        videoRef.current.currentTime = seconds;
        // 可选: 自动播放
        // videoRef.current.play();
      }
    });

    return () => unsubscribe();
  }, []);

  // 示例1: 批量插入时间戳
  const handleInsertTimestamps = () => {
    const timestamps = [5, 15, 30, 45, 60, 90, 120];
    insertTimestampsFromVideo(editor, timestamps);
  };

  // 示例2: 插入带文本的视频分段
  const handleInsertSegments = () => {
    const segments = [
      { start: 0, end: 15, text: '视频开始,介绍主题' },
      { start: 15, end: 30, text: '第一个知识点讲解' },
      { start: 30, end: 45, text: '案例分析' },
      { start: 45, end: 60, text: '总结与回顾' },
    ];
    insertVideoSegments(editor, segments);
  };

  // 示例3: 模拟视频解析完成后插入
  const handleVideoParsed = () => {
    // 假设这是从AI视频解析服务返回的时间戳
    const parsedTimestamps = [10, 25, 40, 55, 80];
    console.log('视频解析完成,插入时间戳:', parsedTimestamps);
    insertTimestampsFromVideo(editor, parsedTimestamps);
  };

  // 示例4: 自定义时间戳
  const handleCustomTimestamp = () => {
    editor?.commands.insertTimestamp(125, '2:05');
  };

  return (
    <div className="flex flex-col gap-4 p-4 border border-gray-300 rounded-lg">
      <h3 className="text-lg font-semibold text-gray-700">AI 陪练 - 视频时间戳功能示例</h3>

      {/* 视频播放器示例 */}
      <div className="space-y-2">
        <p className="text-sm text-gray-600">示例视频播放器:</p>
        <video
          ref={videoRef}
          className="w-full max-w-lg rounded"
          controls
          src="https://www.w3schools.com/html/mov_bbb.mp4"
        />
      </div>

      {/* 功能按钮 */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={handleInsertTimestamps}
          className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 text-sm font-medium"
        >
          批量插入时间戳
        </button>
        <button
          onClick={handleInsertSegments}
          className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 text-sm font-medium"
        >
          插入带文本的分段
        </button>
        <button
          onClick={handleVideoParsed}
          className="px-3 py-1.5 bg-green-100 text-green-700 rounded hover:bg-green-200 text-sm font-medium"
        >
          模拟视频解析完成
        </button>
        <button
          onClick={handleCustomTimestamp}
          className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 text-sm font-medium"
        >
          插入自定义时间戳
        </button>
      </div>

      {/* 使用说明 */}
      <div className="text-sm text-gray-600 space-y-1">
        <p className="font-medium">使用说明:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>点击时间戳可将视频跳转到对应位置</li>
          <li>时间戳不可编辑,只能点击或删除</li>
          <li>悬停在时间戳上会显示删除按钮</li>
          <li>时间戳样式为紫色渐变徽章</li>
        </ul>
      </div>

      {/* API 使用示例 */}
      <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
        <p className="font-mono whitespace-pre-wrap">{`// 在视频解析完成后调用
const timestamps = [5, 15, 30, 45, 60];
insertTimestampsFromVideo(editor, timestamps);

// 监听时间戳点击事件
const unsubscribe = listenVideoSeek((seconds) => {
  videoPlayerRef.current?.seekTo(seconds);
});
`}</p>
      </div>
    </div>
  );
};
