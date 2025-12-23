import type { Assistant } from '@/api/assistant'

export const mockAssistants: Assistant[] = [
  {
    id: 1,
    name: '文案助手',
    description: '专业的文案创作专家，帮您撰写营销文案、广告语等',
    avatar: 'ri:quill-pen-line',
    category: 'writing',
    createdAt: '2023-01-01',
  },
  {
    id: 2,
    name: '代码专家',
    description: '精通多种编程语言，解答技术难题，审查代码质量',
    avatar: 'ri:code-box-line',
    category: 'coding',
    createdAt: '2023-01-02',
  },
  {
    id: 3,
    name: '翻译官',
    description: '支持多语言互译，保持原文语境和专业术语准确性',
    avatar: 'ri:translate-2',
    category: 'tools',
    createdAt: '2023-01-03',
  },
  {
    id: 4,
    name: '法律顾问',
    description: '提供基础法律咨询，协助起草合同和法律文书',
    avatar: 'ri:scales-3-line',
    category: 'consulting',
    createdAt: '2023-01-04',
  },
  {
    id: 5,
    name: '画图大师',
    description: '根据描述生成高质量图片，支持多种艺术风格',
    avatar: 'ri:image-line',
    category: 'creative',
    createdAt: '2023-01-05',
  },
  {
    id: 6,
    name: '数据分析师',
    description: '处理复杂数据，生成可视化图表和分析报告',
    avatar: 'ri:bar-chart-line',
    category: 'data',
    createdAt: '2023-01-06',
  }
]
