# AI 陪练项目 - 视频时间戳功能使用文档

## 功能概述

视频解析后会生成时间戳放在编辑器中,时间戳具有以下特性:
- ✅ **不可编辑** - 时间戳文本不能被修改
- ✅ **可删除** - 悬停显示删除按钮,点击可删除
- ✅ **可点击** - 点击时间戳跳转到视频对应位置
- ✅ **特殊样式** - 紫色渐变徽章样式,带时钟图标

## 快速开始

### 1. 基础使用

```typescript
import { Tiptap } from './tiptap/Tiptap';

function App() {
  return <Tiptap />;
}
```

### 2. 自定义视频跳转回调

```typescript
import { Tiptap } from './tiptap/Tiptap';

// 你需要修改 Tiptap 组件,接受外部回调
function App() {
  const videoPlayerRef = useRef<HTMLVideoElement>(null);

  const handleVideoSeek = (seconds: number) => {
    if (videoPlayerRef.current) {
      videoPlayerRef.current.currentTime = seconds;
    }
  };

  return <Tiptap onVideoSeek={handleVideoSeek} />;
}
```

## API 文档

### insertTimestampsFromVideo

批量插入时间戳到编辑器

```typescript
import { insertTimestampsFromVideo } from './tiptap/timestamp-utils';

const timestamps = [5, 15, 30, 45, 60];
insertTimestampsFromVideo(editor, timestamps);
```

**参数:**
- `editor`: TipTap 编辑器实例
- `timestamps`: 时间戳数组(秒数)

### insertVideoSegments

插入带文本的视频分段

```typescript
import { insertVideoSegments } from './tiptap/timestamp-utils';

const segments = [
  { start: 0, end: 15, text: '视频开始,介绍主题' },
  { start: 15, end: 30, text: '第一个知识点讲解' },
  { start: 30, end: 45, text: '案例分析' },
];
insertVideoSegments(editor, segments);
```

### editor.commands.insertTimestamp

插入单个时间戳

```typescript
editor.commands.insertTimestamp(125, '2:05');
// 或使用默认格式化
editor.commands.insertTimestamp(30); // 自动显示为 "0:30"
```

### listenVideoSeek

监听时间戳点击事件

```typescript
import { listenVideoSeek } from './tiptap/timestamp-utils';

const unsubscribe = listenVideoSeek((seconds) => {
  // 处理视频跳转
  videoPlayerRef.current?.seekTo(seconds);
});

// 组件卸载时清理
return () => unsubscribe();
```

### getAllTimestamps

获取编辑器中所有时间戳

```typescript
import { getAllTimestamps } from './tiptap/timestamp-utils';

const timestamps = getAllTimestamps(editor);
console.log(timestamps);
// 输出: [{ pos: 5, seconds: 30 }, { pos: 15, seconds: 60 }]
```

### deleteTimestamp

删除指定时间戳

```typescript
import { deleteTimestamp } from './tiptap/timestamp-utils';

deleteTimestamp(editor, 30); // 删除30秒的时间戳
```

## 完整示例

### 示例1: 视频解析后自动插入

```typescript
import { useEffect } from 'react';
import { insertTimestampsFromVideo } from './tiptap/timestamp-utils';

function VideoAnalysis({ editor }) {
  useEffect(() => {
    // 模拟视频API调用
    async function analyzeVideo(videoUrl: string) {
      const response = await fetch('/api/analyze-video', {
        method: 'POST',
        body: JSON.stringify({ url: videoUrl }),
      });

      const result = await response.json();
      const timestamps = result.timestamps; // [5, 15, 30, 45, 60]

      insertTimestampsFromVideo(editor, timestamps);
    }

    analyzeVideo('https://example.com/video.mp4');
  }, [editor]);

  return <div>正在分析视频...</div>;
}
```

### 示例2: 集成视频播放器

```typescript
import { useRef, useEffect } from 'react';
import { Editor } from '@tiptap/react';
import { listenVideoSeek } from './tiptap/timestamp-utils';

function VideoEditor({ editor }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // 监听时间戳点击
    const unsubscribe = listenVideoSeek((seconds) => {
      if (videoRef.current) {
        videoRef.current.currentTime = seconds;
        videoRef.current.play();
      }
    });

    return unsubscribe;
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <video
        ref={videoRef}
        src="https://example.com/video.mp4"
        controls
        className="w-full"
      />
      {/* 编辑器组件 */}
    </div>
  );
}
```

### 示例3: 批量生成带说明的时间戳

```typescript
import { insertVideoSegments } from './tiptap/timestamp-utils';

function generateTimestampsFromAI(editor: Editor) {
  // 假设从AI服务获取分段信息
  const aiSegments = [
    { start: 0, end: 30, topic: '开场介绍', summary: '介绍AI陪练的概念' },
    { start: 30, end: 60, topic: '核心功能', summary: '讲解三大核心功能' },
    { start: 60, end: 90, topic: '案例分析', summary: '实际应用场景演示' },
  ];

  const segments = aiSegments.map((seg) => ({
    start: seg.start,
    end: seg.end,
    text: `${seg.topic} - ${seg.summary}`,
  }));

  insertVideoSegments(editor, segments);
}
```

## 样式定制

时间戳样式定义在 `src/tiptap/extensions/timestamp/timestamp.scss`,你可以修改:

```scss
.timestamp-badge {
  /* 主样式 - 紫色渐变 */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #ffffff;
  border-radius: 12px;
  /* ... */
}

.timestamp-badge:hover {
  /* 悬停效果 */
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.4);
}

.timestamp-delete {
  /* 删除按钮 */
  opacity: 0; /* 默认隐藏 */
}

.timestamp-badge:hover .timestamp-delete {
  opacity: 1; /* 悬停显示 */
}
```

## 扩展配置

在 `src/tiptap/extensions/starter-kit.ts` 中配置时间戳扩展:

```typescript
Timestamp.configure({
  onSeek: (seconds: number) => {
    // 自定义跳转逻辑
    console.log('Seek to:', seconds);
  },
}),
```

## 注意事项

1. **contentEditable**: 时间戳节点设置了 `contentEditable="false"`,确保不可编辑
2. **atom**: 节点标记为 `atom`,使其成为独立单元
3. **事件传播**: 时间戳点击事件通过 CustomEvent 传播,可在任何组件监听
4. **时间格式**: 使用 `formatTime()` 函数将秒数转换为 `MM:SS` 或 `HH:MM:SS` 格式

## 测试

你可以使用提供的示例组件测试功能:

```typescript
import { VideoTimestampExample } from './tiptap/VideoTimestampExample';

<VideoTimestampExample editor={editor} />
```

这个示例包含:
- 示例视频播放器
- 各种插入时间戳的按钮
- 完整的使用说明
- API 代码示例
