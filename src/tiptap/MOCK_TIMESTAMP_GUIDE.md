# Mock 数据中的时间戳功能使用指南

## 概述

时间戳功能现已完全支持在 mock 数据中渲染。视频解析后生成的内容可以直接包含时间戳节点,这些时间戳:
- ✅ 在编辑器中正确渲染
- ✅ 点击后触发视频跳转事件
- ✅ 支持删除操作
- ✅ 样式统一为紫色渐变徽章

## 可用的 Mock 内容

### 1. 默认内容 (content)
- 标准的编辑器演示内容
- 包含图片、视频、表格等元素
- 不包含时间戳

### 2. 视频分析完整版 (videoAnalysisContent)
- AI 陪练项目的完整视频分析报告
- 包含 7 个关键时间点
- 分为 4 个主要部分
- 包含学习建议和数据统计

**时间点:**
- 0:00 - 课程开始
- 0:30 - 实际案例展示
- 1:00 - 实时语音识别
- 1:30 - 智能反馈系统
- 2:05 - 个性化学习路径
- 2:30 - 实际案例进步数据
- 3:00 - 深入案例分析
- 3:30 - 总结与展望
- 4:00 - 未来功能

### 3. 视频分析简化版 (simpleVideoContent)
- 简单的测试内容
- 包含 4 个基本时间点
- 适合快速测试时间戳功能

**时间点:**
- 0:05 - 开始
- 0:15 - 第一个重点
- 0:30 - 第二个重点
- 0:45 - 总结

## 在编辑器中使用

### 方法 1: 使用切换按钮(推荐)

编辑器顶部有三个内容切换按钮:
- **默认内容** - 显示标准演示内容
- **视频分析(完整)** - 显示完整的 AI 陪练视频分析
- **视频分析(简化)** - 显示简化版测试内容

点击即可切换,时间戳会立即渲染并可点击。

### 方法 2: 直接使用 mock 数据

```typescript
import { videoAnalysisContent } from './tiptap/mocks';
import { Editor } from '@tiptap/react';

function MyComponent() {
  const editor = useEditor({
    extensions: getExtensions({}),
    content: videoAnalysisContent,
  });

  return <EditorContent editor={editor} />;
}
```

## 从后端 API 创建内容

如果你的后端 API 返回视频解析结果,可以这样转换:

### 后端数据格式

```typescript
interface VideoSegment {
  start: number;  // 开始时间(秒)
  end: number;    // 结束时间(秒)
  text: string;  // 分段文本
  tags?: string[]; // 标签(可选)
}
```

### 转换为编辑器内容

```typescript
import { createVideoContent } from './tiptap/mocks/videoAnalysisContent';

// 假设从 API 获取的数据
const apiResponse = {
  title: "JavaScript 高级教程",
  segments: [
    { start: 0, end: 30, text: "课程介绍和环境配置" },
    { start: 30, end: 60, text: "变量和数据类型详解" },
    { start: 60, end: 90, text: "函数作用域和闭包" },
    { start: 90, end: 120, text: "异步编程基础" },
  ],
};

// 转换为编辑器内容
const content = createVideoContent(apiResponse.segments, apiResponse.title);

// 使用内容
const editor = useEditor({
  extensions: getExtensions({}),
  content: content,
});
```

## 时间戳数据结构

在 mock 数据中,时间戳节点的结构如下:

```json
{
  "type": "timestamp",
  "attrs": {
    "seconds": 30,
    "label": "0:30"
  }
}
```

### 字段说明

| 字段 | 类型 | 说明 | 必需 |
|------|------|------|------|
| type | string | 固定为 "timestamp" | 是 |
| attrs | object | 时间戳属性 | 是 |
| attrs.seconds | number | 时间点(秒) | 是 |
| attrs.label | string | 显示文本(格式化后) | 否(会自动生成) |

### 示例段落

```json
{
  "type": "paragraph",
  "content": [
    {
      "type": "timestamp",
      "attrs": {
        "seconds": 60,
        "label": "1:00"
      }
    },
    {
      "type": "text",
      "text": " - 这是时间点 1 分钟的描述文本"
    }
  ]
}
```

## 监听时间戳点击

时间戳点击后会触发自定义事件,可以监听:

```typescript
import { listenVideoSeek } from './tiptap/timestamp-utils';

useEffect(() => {
  const unsubscribe = listenVideoSeek((seconds) => {
    // 跳转到视频对应位置
    if (videoRef.current) {
      videoRef.current.currentTime = seconds;
      videoRef.current.play();
    }
  });

  return () => unsubscribe();
}, []);
```

## 完整示例: 视频播放器集成

```typescript
import React, { useEffect, useRef } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import { videoAnalysisContent } from './tiptap/mocks';
import { getExtensions } from './tiptap/extensions';
import { listenVideoSeek } from './tiptap/timestamp-utils';

function VideoEditor() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 监听时间戳点击
  useEffect(() => {
    const unsubscribe = listenVideoSeek((seconds) => {
      if (videoRef.current) {
        videoRef.current.currentTime = seconds;
        videoRef.current.play();
      }
    });

    return () => unsubscribe();
  }, []);

  // 初始化编辑器
  const editor = useEditor({
    extensions: getExtensions({
      onVideoSeek: (seconds) => {
        console.log('Video seek to:', seconds);
      },
    }),
    content: videoAnalysisContent,
  });

  return (
    <div className="flex flex-col gap-4">
      {/* 视频播放器 */}
      <video
        ref={videoRef}
        src="https://example.com/video.mp4"
        controls
        className="w-full rounded-lg"
      />

      {/* 编辑器 */}
      {editor && <EditorContent editor={editor} />}
    </div>
  );
}

export default VideoEditor;
```

## 批量生成时间戳内容

如果你需要从时间戳数组快速生成内容:

```typescript
import { insertTimestampsFromVideo } from './tiptap/timestamp-utils';

// 时间戳数组(秒)
const timestamps = [5, 15, 30, 45, 60];

// 插入到编辑器
insertTimestampsFromVideo(editor, timestamps);
```

## 注意事项

1. **时间格式**: `label` 字段会自动格式化为 `MM:SS` 或 `HH:MM:SS`
2. **不可编辑**: 时间戳节点设置了 `contentEditable="false"`
3. **删除功能**: 悬停时间戳会显示删除按钮
4. **事件监听**: 使用 `listenVideoSeek` 监听点击事件
5. **强制刷新**: 切换内容时使用 `key` 属性强制重新渲染编辑器

## 测试步骤

1. 启动开发服务器: `pnpm run dev`
2. 在编辑器顶部点击 **"视频分析(完整)"** 或 **"视频分析(简化)"** 按钮
3. 查看时间戳是否正确渲染(紫色渐变徽章)
4. 点击任意时间戳,查看控制台输出 "Seek video to: X"
5. 悬停时间戳,查看删除按钮是否显示
6. 点击删除按钮,确认时间戳被删除

## 相关文件

- `src/tiptap/mocks/videoAnalysisContent.ts` - 视频分析 mock 数据
- `src/tiptap/Tiptap.tsx` - 主编辑器组件(包含切换功能)
- `src/tiptap/timestamp-utils.ts` - 时间戳工具函数
- `src/tiptap/extensions/timestamp/` - 时间戳扩展实现

## 下一步

- 集成实际的视频播放器
- 从后端 API 获取真实的视频解析数据
- 自定义时间戳样式
- 添加时间戳编辑功能(如果需要)
