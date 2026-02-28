# 视频时间戳功能 - AI 陪练项目适配

## ✨ 功能特性

- **不可编辑**: 时间戳文本不能被修改
- **可删除**: 悬停显示删除按钮,点击删除
- **可点击**: 点击跳转到视频对应位置
- **特殊样式**: 紫色渐变徽章,带时钟图标

## 📁 新增文件

```
src/tiptap/
├── extensions/
│   └── timestamp/
│       ├── timestamp.ts           # 时间戳扩展定义
│       ├── TimestampNodeView.tsx  # React 组件渲染
│       ├── timestamp.scss         # 样式文件
│       └── index.ts               # 导出
├── timestamp-utils.ts             # 工具函数集合
├── VideoTimestampExample.tsx      # 使用示例组件
├── TIMESTAMP_USAGE.md             # 详细使用文档
└── TIMESTAMP_README_ZH.md         # 中文说明
```

## 🚀 快速使用

### 1. 插入时间戳

```typescript
// 方法1: 批量插入
import { insertTimestampsFromVideo } from './tiptap/timestamp-utils';
const timestamps = [5, 15, 30, 45, 60];
insertTimestampsFromVideo(editor, timestamps);

// 方法2: 插入单个
editor.commands.insertTimestamp(30, '0:30');

// 方法3: 带文本的分段
import { insertVideoSegments } from './tiptap/timestamp-utils';
const segments = [
  { start: 0, end: 15, text: '视频开始,介绍主题' },
  { start: 15, end: 30, text: '第一个知识点讲解' },
];
insertVideoSegments(editor, segments);
```

### 2. 监听点击事件

```typescript
import { listenVideoSeek } from './tiptap/timestamp-utils';

const unsubscribe = listenVideoSeek((seconds) => {
  // 跳转到视频对应位置
  videoPlayerRef.current?.seekTo(seconds);
});

// 清理监听器
return () => unsubscribe();
```

## 📋 实际应用场景

### 场景1: 视频解析后自动插入

```typescript
// 视频分析完成后的回调
function onVideoAnalyzed(timestamps: number[]) {
  insertTimestampsFromVideo(editor, timestamps);
  // timestamps: [5, 15, 30, 45, 60]
}
```

### 场景2: AI 生成的分段内容

```typescript
// AI 分析返回的分段信息
const aiSegments = [
  { start: 0, end: 30, text: '开场介绍 - 讲解AI陪练概念' },
  { start: 30, end: 60, text: '核心功能 - 介绍三大功能模块' },
  { start: 60, end: 90, text: '案例分析 - 实际场景演示' },
];

insertVideoSegments(editor, aiSegments);
```

### 场景3: 手动标记重点

```typescript
// 用户手动标记重点时间点
editor.commands.insertTimestamp(125); // 显示为 "2:05"
```

## 🎨 样式说明

- **渐变背景**: 紫色渐变 `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- **圆角徽章**: `border-radius: 12px`
- **悬停效果**: 上浮 + 阴影增强
- **删除按钮**: 悬停时显示,X 图标

## 📝 测试方法

在编辑器中点击 **"Add Timestamp"** 按钮测试基本功能,或使用 `VideoTimestampExample` 组件查看完整示例。

## ⚙️ 配置扩展

如需自定义,修改 `src/tiptap/extensions/starter-kit.ts`:

```typescript
Timestamp.configure({
  onSeek: (seconds) => {
    // 自定义跳转逻辑
  },
}),
```

## 🔗 相关文档

- 详细 API 文档: `TIMESTAMP_USAGE.md`
- 使用示例: `VideoTimestampExample.tsx`
