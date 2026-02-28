import { Content } from "@tiptap/react";
import { formatTime } from "../extensions/timestamp";

/**
 * AI 陪练项目 - 视频解析后的内容
 * 包含时间戳节点,点击可联动跳转到视频对应位置
 */
export const videoAnalysisContent: Content = {
  type: "doc",
  content: [
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 1,
          },
          content: [
            {
              type: "text",
              text: "AI 陪练 - 视频分析报告",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "以下内容由 AI 自动解析生成,包含视频关键时间点标记。点击时间戳可跳转到视频对应位置。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 2,
          },
          content: [
            {
              type: "text",
              text: "📹 视频分段解析",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 3,
          },
          content: [
            {
              type: "text",
              text: "第一部分: 开场介绍",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 0,
                label: formatTime(0),
              },
            },
            {
              type: "text",
              text: " - 课程开始,讲师介绍本次 AI 陪练的核心主题。首先讲解了什么是智能语音交互系统,以及它在现代教育中的应用场景。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 30,
                label: formatTime(30),
              },
            },
            {
              type: "text",
              text: " - 展示了实际案例,说明 AI 陪练如何帮助学生提升口语表达能力。通过实时语音识别和智能反馈,让学生获得个性化指导。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 3,
          },
          content: [
            {
              type: "text",
              text: "第二部分: 核心功能演示",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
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
              text: " - 进入功能演示环节。首先介绍",
            },
            {
              type: "bold",
              content: [
                {
                  type: "text",
                  text: "实时语音识别",
                },
              ],
        },
            {
              type: "text",
              text: "功能,展示系统能够准确识别中英文混合语音,并在 0.5 秒内完成转换。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 90,
                label: formatTime(90),
              },
            },
            {
              type: "text",
              text: " - 演示",
            },
            {
              type: "bold",
              content: [
                {
                  type: "text",
                  text: "智能反馈系统",
                },
              ],
        },
            {
              type: "text",
              text: ",包括发音纠正、语法建议和表达优化三个维度。系统会根据学生的表现给出针对性的改进建议。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 125,
                label: formatTime(125),
              },
            },
            {
              type: "text",
              text: " - 介绍",
            },
            {
              type: "bold",
              content: [
                {
                  type: "text",
                  text: "个性化学习路径",
                },
              ],
        },
            {
              type: "text",
              text: "功能,说明系统如何根据学生的薄弱环节自动调整练习内容和难度。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 3,
          },
          content: [
            {
              type: "text",
              text: "第三部分: 实际案例分析",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 150,
                label: formatTime(150),
              },
            },
            {
              type: "text",
              text: " - 展示真实学生使用 AI 陪练后的进步数据。通过 30 天的练习,学生的口语得分平均提升了 45%,自信心显著增强。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 180,
                label: formatTime(180),
              },
            },
            {
              type: "text",
              text: " - 深入分析具体案例,对比练习前后的表现变化。通过对比录音,可以清晰地看到发音准确度和流利度的明显提升。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 3,
          },
          content: [
            {
              type: "text",
              text: "第四部分: 总结与展望",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 210,
                label: formatTime(210),
              },
            },
            {
              type: "text",
              text: " - 总结本次课程的重点内容:AI 陪练系统的三大核心功能和实际应用效果。强调技术创新如何为教育带来变革。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 240,
                label: formatTime(240),
              },
            },
            {
              type: "text",
              text: " - 展望未来,介绍即将上线的新功能,包括多语言支持、虚拟现实交互和更高级的 AI 语音模拟技术。",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 2,
          },
          content: [
            {
              type: "text",
              text: "💡 学习建议",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "bulletList",
          content: [
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [
                    {
                      type: "text",
                      text: "每天至少练习 30 分钟,保持学习连续性",
                    },
                  ],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [
                    {
                      type: "text",
                      text: "重点关注系统反馈的发音问题,反复练习",
                    },
                  ],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [
                    {
                      type: "text",
                      text: "点击时间戳回看对应视频段落,加深理解",
                    },
                  ],
                },
              ],
            },
            {
              type: "listItem",
              content: [
                {
                  type: "paragraph",
                  content: [
                    {
                      type: "text",
                      text: "定期查看进步报告,调整学习策略",
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 2,
          },
          content: [
            {
              type: "text",
              text: "📊 课程数据统计",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "text",
              text: "总时长: 4 分钟 | 关键时间点: 7 个 | 重点分段: 4 个",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [],
        },
      ],
    },
  ],
};

/**
 * 简化版视频分析内容
 * 适用于快速测试时间戳功能
 */
export const simpleVideoContent: Content = {
  type: "doc",
  content: [
    {
      type: "dBlock",
      content: [
        {
          type: "heading",
          attrs: {
            level: 2,
          },
          content: [
            {
              type: "text",
              text: "视频关键时间点",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 5,
                label: formatTime(5),
              },
            },
            {
              type: "text",
              text: " - 开始",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 15,
                label: formatTime(15),
              },
            },
            {
              type: "text",
              text: " - 第一个重点",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 30,
                label: formatTime(30),
              },
            },
            {
              type: "text",
              text: " - 第二个重点",
            },
          ],
        },
      ],
    },
    {
      type: "dBlock",
      content: [
        {
          type: "paragraph",
          content: [
            {
              type: "timestamp",
              attrs: {
                seconds: 45,
                label: formatTime(45),
              },
            },
            {
              type: "text",
              text: " - 总结",
            },
          ],
        },
      ],
    },
  ],
};



/**
 * 视频解析后的原始数据结构
 * 用于从后端 API 转换为编辑器内容
 */
export interface VideoSegment {
  start: number;  // 开始时间(秒)
  end: number;    // 结束时间(秒)
  text: string;  // 分段文本
  tags?: string[]; // 标签(可选)
}

/**
 * 从视频分段数据生成编辑器内容
 * @param segments 视频分段数据
 * @param title 标题(可选)
 */
export function createVideoContent(
  segments: VideoSegment[],
  title: string = "视频分析报告"
): Content {
  return {
    type: "doc",
    content: [
      {
        type: "dBlock",
        content: [
          {
            type: "heading",
            attrs: { level: 1 },
            content: [{ type: "text", text: title }],
          },
        ],
      },
      ...segments.map((segment) => ({
        type: "dBlock" as const,
        content: [
          {
            type: "paragraph" as const,
            content: [
              {
                type: "timestamp" as const,
                attrs: {
                  seconds: segment.start,
                  label: formatTime(segment.start),
                },
              },
              {
                type: "text" as const,
                text: ` - ${segment.text}`,
              },
            ],
          },
        ],
      })),
    ],
  };
}
