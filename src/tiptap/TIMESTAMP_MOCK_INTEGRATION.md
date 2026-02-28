# 🎬 时间戳 Mock 数据集成说明

## ✅ 已完成功能

视频解析后的时间戳现在可以直接在 mock 数据中渲染,并支持点击联动!

### 核心特性

- 📝 **Mock 数据直接渲染** - 无需手动插入,时间戳直接在内容中显示
- 🎯 **点击联动** - 点击时间戳触发视频跳转事件
- ✨ **自动样式** - 紫色渐变徽章样式,带时钟图标
- 🗑️ **可删除** - 悬停显示删除按钮
- 🔄 **内容切换** - 一键切换不同类型的演示内容

## 📦 可用的 Mock 内容

### 1. videoAnalysisContent - 完整视频分析
- AI 陪练项目完整演示
- 7 个关键时间点(0:00 - 4:00)
- 4 个分段讲解
- 包含学习建议和数据统计

**使用方式:**
```typescript
import { videoAnalysisContent } from './tiptap/mocks';
```

### 2. simpleVideoContent - 简化版本
- 快速测试用
- 4 个基本时间点
- 适合功能验证

**使用方式:**
```typescript
import { simpleVideoContent } from './tiptap/mocks';
```

### 3. content - 默认内容
- 标准编辑器演示
- 不包含时间戳

## 🚀 快速开始

### 在编辑器中切换内容

编辑器顶部有三个按钮,点击即可切换:

```
[默认内容] [视频分析(完整)] [视频分析(简化)]
```

### 代码中使用

```typescript
import { videoAnalysisContent } from './tiptap/mocks';
import { EditorContent, useEditor } from '@tiptap/react';

function App() {
  const editor = useEditor({
    content: videoAnalysisContent,
    // ...其他配置
  });

  return <EditorContent editor={editor} />;
}
```

## 📋 时间戳数据格式

### 在 JSON 中定义

```json
{
  "type": "paragraph",
  "content": [
    {
      "type": "timestamp",
      "attrs": {
        "seconds": 30,
        "label": "0:30"
      }
    },
    {
      "type": "text",
      "text": " - 这是描述文本"
    }
  ]
}
```

### 属性说明

| 属性 | 类型 | 说明 | 示例 |
|------|------|------|------|
| seconds | number | 时间点(秒) | 30 |
| label | string | 显示文本 | "0:30" |

## 🎥 从 API 创建内容

```typescript
import { createVideoContent, VideoSegment } from './tiptap/mocks/videoAnalysisContent';

// 从 API 获取的数据
const segments: VideoSegment[] = [
  { start: 0, end: 30, text: "课程介绍" },
  { start: 30, end: 60, text: "核心功能" },
];

// 转换为编辑器内容
const content = createVideoContent(segments, "视频标题");

// 使用
const editor = useEditor({ content });
```

## 🎯 点击联动

### 监听时间戳点击

```typescript
import { listenVideoSeek } from './tiptap/timestamp-utils';

useEffect(() => {
  const unsubscribe = listenVideoSeek((seconds) => {
    // 跳转视频
    videoRef.current!.currentTime = seconds;
  });

  return () => unsubscribe();
}, []);
```

### 编辑器配置回调

```typescript
import { getExtensions } from './tiptap/extensions';

const editor = useEditor({
  extensions: getExtensions({
    onVideoSeek: (seconds) => {
      console.log('Seek to:', seconds);
      // 处理视频跳转
    },
  }),
  content: videoAnalysisContent,
});
```

## 🧪 测试步骤

1. **启动开发服务器**
   ```bash
   pnpm run dev
   ```

2. **切换到视频分析内容**
   - 点击 "视频分析(完整)" 或 "视频分析(简化)" 按钮

3. **验证渲染**
   - 看到紫色渐变的时间戳徽章
   - 时间格式正确(如 "0:30", "1:00")

4. **测试点击联动**
   - 点击任意时间戳
   - 查看控制台输出: "Seek video to: X"

5. **测试删除功能**
   - 悬停时间戳
   - 点击出现的 X 按钮
   - 确认时间戳被删除

## 📂 文件结构

```
src/tiptap/
├── mocks/
│   ├── videoAnalysisContent.ts    # 视频分析 mock 数据
│   └── index.ts                   # 导出所有内容
├── Tiptap.tsx                     # 主编辑器(含切换按钮)
├── timestamp-utils.ts             # 时间戳工具函数
└── MOCK_TIMESTAMP_GUIDE.md       # 详细使用指南
```

## 🎨 自定义内容

### 创建自定义 Mock

```typescript
import { Content } from "@tiptap/react";
import { formatTime } from "../extensions/timestamp";

export const myCustomContent: Content = {
  type: "doc",
  content: [
    {
      type: "paragraph",
      content: [
        {
          type: "timestamp",
          attrs: {
            seconds: 60,
            label: formatTime(60),
          },
        },
        {
          type: "text",
          text: " - 我的时间戳内容",
        },
      ],
    },
  ],
};
```

## ⚡ 常见问题

### Q: 时间戳没有显示?
A: 确保 `Timestamp` 扩展已添加到 `getExtensions` 中。

### Q: 点击时间戳没有反应?
A: 检查 `listenVideoSeek` 是否正确注册,或控制台是否有输出。

### Q: 如何批量插入时间戳?
A: 使用 `insertTimestampsFromVideo(editor, [10, 20, 30])`。

### Q: 时间格式可以自定义吗?
A: 可以,修改 `formatTime` 函数或直接设置 `label` 属性。

## 📚 相关文档

- [详细使用指南](./MOCK_TIMESTAMP_GUIDE.md)
- [API 文档](./TIMESTAMP_USAGE.md)
- [中文说明](./TIMESTAMP_README_ZH.md)

## 🎉 完成!

现在你可以:
1. ✅ 使用预置的视频分析 mock 内容
2. ✅ 创建自定义的带时间戳内容
3. ✅ 从 API 数据生成时间戳内容
4. ✅ 实现时间戳与视频的联动跳转

开始体验吧! 🚀
