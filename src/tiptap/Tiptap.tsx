/* eslint-disable */
import { Editor } from "@tiptap/core";
import { EditorContent, useEditor } from "@tiptap/react";
import { debounce } from 'lodash';
import { useCallback, useState } from "react";
import "tippy.js/animations/shift-toward-subtle.css";
// import applyDevTools from "prosemirror-dev-tools";

import { getExtensions } from "./extensions";
import { CustomBubbleMenu, LinkBubbleMenu } from "./menus";
import { content, videoAnalysisContent, simpleVideoContent } from "./mocks";
import { notitapEditorClass } from './proseClassString'
import { Content } from "@tiptap/react";
import markdown from './mocks/video.md';
import { Markdown } from 'tiptap-markdown';

import "./styles/tiptap.scss";
import { ColorPicker } from "./menus/bubble-menu/ColorPicker";
import { FontPicker } from "./menus/bubble-menu/FontPicker";
import { TextAlignPicker } from "./menus/bubble-menu/TextAlignPicker";

Markdown.configure({
  html: false, // Allow HTML input/output
  tightLists: true, // No <p> inside <li> in markdown output
  tightListClass: 'tight', // Add class to <ul> allowing you to remove <p> margins when tight
  bulletListMarker: '-', // <li> prefix in markdown output
  linkify: true, // Create links from "https://..." text
  breaks: false, // New lines (\n) in markdown input are converted to <br>
  transformPastedText: false, // Allow to paste markdown text in the editor
  transformCopiedText: false // Copied text is transformed to markdown
});

export const Tiptap = () => {
  const logContent = useCallback(
    (e: Editor) => console.log(e.getJSON()),
    []
  );

  // 预留给 LinkBubbleMenu 使用
  const [isAddingNewLink, setIsAddingNewLink] = useState(false);
  const openLinkModal = () => setIsAddingNewLink(true);

  // 处理视频跳转
  const handleVideoSeek = (seconds: number) => {
    console.log('Seek video to:', seconds);
    // TODO: 在这里调用你的视频播放器跳转方法
    // 例如: videoPlayerRef.current?.seekTo(seconds);
  };

  const addImage = () =>
    editor?.commands.setMedia({
      src: "https://source.unsplash.com/8xznAGy4HcY/800x400",
      "media-type": "img",
      alt: "Something else",
      title: "Something",
      width: "800",
      height: "400",
    });

  const videoUrl =
    "https://user-images.githubusercontent.com/45892659/178123048-0257e732-8cc2-466b-8447-1e2b7cd1b5d9.mov";

  const addVideo = () =>
    editor?.commands.setMedia({
      src: videoUrl,
      "media-type": "video",
      alt: "Some Video",
      title: "Some Title Video",
      width: "400",
      height: "400",
    });

  const editor = useEditor({
    extensions: [...getExtensions({ openLinkModal, onVideoSeek: handleVideoSeek }), Markdown],
    content: '<div data-type="d-block">\n<h1 style="text-align: left;">AI 陪练 - 视频分析报告</h1>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;">以下内容由 AI <span style="color: rgb(255, 0, 255);">自动解析生成</span>，包<span style="color: rgb(255, 94, 94);">含视频</span>关键时间点标记。点击时间戳可跳转到视频对应位置。</p>\n</div>\n\n<div data-type="d-block">\n<h2 style="text-align: left;">📹 视频分段解析</h2>\n</div>\n\n<div data-type="d-block">\n<h3 style="text-align: left;">第一部分: 开场介绍</h3>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="0" data-label="0:00"></span> - 课程开始，讲师介绍本次 AI 陪练的核心主题。首先讲解了什么是智能语音交互系统，以及它在现代教育中的应用场景。</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="30" data-label="0:30"></span> - 展示了实际案例，说明 AI 陪练如何帮助学生提升口语表达能力。通过实时语音识别和智能反馈，让学生获得个性化指导。</p>\n</div>\n\n<div data-type="d-block">\n<h3 style="text-align: left;">第二部分: 核心功能演示</h3>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="60" data-label="1:00"></span> - 进入功能演示环节。首先介绍<strong>实时语音识别</strong>功能，展示系统能够准确识别中英文混合语音，并在 0.5 秒内完成转换。</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="90" data-label="1:30"></span> - 演示<strong>智能反馈系统</strong>，包括发音纠正、语法建议和表达优化三个维度。系统会根据学生的表现给出针对性的改进建议。</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="125" data-label="2:05"></span> - 介绍<strong>个性化学习路径</strong>功能，说明系统如何根据学生的薄弱环节自动调整练习内容和难度。</p>\n</div>\n\n<div data-type="d-block">\n<h3 style="text-align: left;">第三部分: 实际案例分析</h3>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="150" data-label="2:30"></span> - 展示真实学生使用 AI 陪练后的进步数据。通过 30 天的练习，学生的口语得分平均提升了 45%，自信心显著增强。</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="180" data-label="3:00"></span> - 深入分析具体案例，对比练习前后的表现变化。通过对比录音，可以清晰地看到发音准确度和流利度的明显提升。</p>\n</div>\n\n<div data-type="d-block">\n<h3 style="text-align: left;">第四部分: 总结与展望</h3>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="210" data-label="3:30"></span> - 总结本次课程的重点内容:AI 陪练系统的三大核心功能和实际应用效果。强调技术创新如何为教育带来变革。</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"><span data-type="timestamp" class="timestamp-node" contenteditable="false" data-seconds="240" data-label="4:00"></span> - 展望未来，介绍即将上线的新功能，包括多语言支持、虚拟现实交互和更高级的 AI 语音模拟技术。</p>\n</div>\n\n<div data-type="d-block">\n<h2 style="text-align: left;">💡 学习建议</h2>\n</div>\n\n<div data-type="d-block">\n<ul class="tight" data-tight="true"><li><p style="text-align: left;">每天至少练习 30 分钟，保持学习连续性</p></li><li><p style="text-align: left;">重点关注系统反馈的发音问题，反复练习</p></li><li><p style="text-align: left;">点击时间戳回看对应视频段落，加深理解</p></li><li><p style="text-align: left;">定期查看进步报告，调整学习策略</p></li></ul>\n</div>\n\n<div data-type="d-block">\n<h2 style="text-align: left;">📊 课程数据统计</h2>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;">总时长: 4 分钟 | 关键时间点: 7 个 | 重点分段: 4 个</p>\n</div>\n\n<div data-type="d-block">\n<p style="text-align: left;"></p>\n</div>',
    editorProps: {
      attributes: {
        class: `${notitapEditorClass} focus:outline-none w-full`,
        spellcheck: "false",
        suppressContentEditableWarning: "true",
      },
    },
    onUpdate: debounce(({ editor: e }) => {
      logContent(e);
    }, 500),
    onBlur: debounce(({ editor: e }) => {
      console.log(e.getJSON(), 'e')
      const md = e?.storage.markdown.getMarkdown();
    }, 500)
  });

  // 跟踪当前内容类型,用于高亮按钮
  const [activeContentType, setActiveContentType] = useState<'default' | 'video' | 'simple'>('default');

  // 使用编辑器的 setContent 方法切换内容,避免 React 渲染冲突
  const handleContentChange = (contentType: 'default' | 'video' | 'simple') => {
    if (!editor) return;

    let newContent: Content;
    switch (contentType) {
      case 'default':
        newContent = content;
        break;
      case 'video':
        newContent = videoAnalysisContent;
        break;
      case 'simple':
        newContent = simpleVideoContent;
        break;
      default:
        return;
    }

    setActiveContentType(contentType);
    editor?.commands.setContent(newContent, false);
  };

  const addTable = () => editor?.commands.insertTable({ rows: 3, cols: 3, withHeaderRow: true })

  // todo:删除
  const testMarkdownConversion = (md: string) => {
    // 创建编辑器实例（带所有需要的扩展）
    const editor = new Editor({
      extensions: getExtensions({ openLinkModal, onVideoSeek: handleVideoSeek }),
      content: md,  // 用markdown初始化
    });

    // 获取生成的JSON
    const generatedJSON = editor.getJSON();

    // 打印结果
    console.log('=== 原始Markdown ===');
    console.log(md);
    console.log('\n=== 生成的JSON ===');
    console.log(JSON.stringify(generatedJSON, null, 2));

    // // 验证时间戳节点
    // const timestampNodes = findNodesByType(generatedJSON, 'timestamp');
    // console.log(`\n=== 时间戳节点统计 ===`);
    // console.log(`找到 ${timestampNodes.length} 个时间戳节点`);
    // timestampNodes.forEach((node, index) => {
    //   console.log(`时间戳 ${index + 1}: ${node.attrs.label} (${node.attrs.seconds}秒)`);
    // });

    // // 验证粗体节点
    // const boldNodes = findNodesWithMark(generatedJSON, 'bold');
    // console.log(`\n=== 粗体文本统计 ===`);
    // console.log(`找到 ${boldNodes.length} 个粗体文本`);
    // boldNodes.forEach((node, index) => {
    //   console.log(`粗体 ${index + 1}: "${node.text}"`);
    // });

    // // 对比原始JSON和生成的JSON
    // const differences = compareJSON(videoAnalysisContent, generatedJSON);

    // if (differences.length === 0) {
    //   console.log('\n✅ 转换完全正确！');
    // } else {
    //   console.log('\n❌ 发现差异：');
    //   differences.forEach(diff => console.log(`  - ${diff}`));
    // }

    // 清理编辑器实例
    editor.destroy();

    console.log('generatedJSON', generatedJSON)
    return {
      original: videoAnalysisContent,
      generated: generatedJSON,
      differences
    };
  }

  return (
    editor && (
      <section className="flex flex-col gap-2 w-full justify-center">
        {/* 内容切换按钮 */}
        <span className="flex gap-2 mb-2">
          <button
            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 ${activeContentType === 'default'
              ? 'bg-indigo-200 text-indigo-800'
              : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
              }`}
            type="button"
            onClick={() => handleContentChange('default')}
          >
            默认内容
          </button>
          <button
            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 ${activeContentType === 'video'
              ? 'bg-purple-200 text-purple-800'
              : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
              }`}
            type="button"
            onClick={() => handleContentChange('video')}
          >
            视频分析(完整)
          </button>
          <button
            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 ${activeContentType === 'simple'
              ? 'bg-green-200 text-green-800'
              : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            type="button"
            onClick={() => handleContentChange('simple')}

          >
            视频分析(简化)
          </button>
          <button
            className={`inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded focus:outline-none focus:ring-2 focus:ring-offset-2 ${activeContentType === 'simple'
              ? 'bg-green-200 text-green-800'
              : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            type="button"
            onClick={() => testMarkdownConversion(markdown)}
          >
            markdown转json(简化)
          </button>

        </span>

        <span className="flex gap-2">
          <button
            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            type="button"
            onClick={() => addImage()}
          >
            Add Image
          </button>
          <button
            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            type="button"
            onClick={() => addVideo()}
          >
            Add Video
          </button>
          <button
            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            type="button"
            onClick={() => addTable()}
          >
            Add table
          </button>
          <button
            className="inline-flex items-center px-2.5 py-1.5 border border-transparent text-xs font-medium rounded text-purple-700 bg-purple-100 hover:bg-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            type="button"
            onClick={() => editor?.commands.insertTimestamp(30, "0:30")}
          >
            Add Timestamp
          </button>
        </span>

        {/* 颜色和字体设置工具栏 */}
        <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg border border-gray-200">
          <span className="text-xs text-gray-500 font-medium">文本样式:</span>
          <ColorPicker editor={editor!} />
          <FontPicker editor={editor!} />
          <TextAlignPicker editor={editor!} />
        </div>

        <EditorContent className="w-full flex justify-center" editor={editor} />

        <CustomBubbleMenu editor={editor} />

        <LinkBubbleMenu editor={editor} />
      </section>
    )
  );
};
