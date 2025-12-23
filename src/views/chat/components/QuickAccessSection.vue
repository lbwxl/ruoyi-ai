<script setup lang="ts">
/**
 * 快捷入口组件
 * 展示8个功能卡片
 */
import { NGrid, NGi, NIcon } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface QuickAccessItem {
  id: string
  label: string
  subLabel: string
  icon: string
  color: string
  bg: string
  action: string
}

const items: QuickAccessItem[] = [
  {
    id: '1',
    label: '帮我写作',
    subLabel: '文档、文件、文案',
    icon: 'ri:edit-2-fill',
    color: '#10b981',
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    action: 'write'
  },
  {
    id: '2',
    label: '语音助手',
    subLabel: '语音交互、会议纪要',
    icon: 'ri:mic-fill',
    color: '#8b5cf6',
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    action: 'voice'
  },
  {
    id: '3',
    label: '阅读理解',
    subLabel: '文档解析、提取要点',
    icon: 'ri:book-open-fill',
    color: '#3b82f6',
    bg: 'bg-blue-50 dark:bg-blue-900/20',
    action: 'read'
  },
  {
    id: '4',
    label: '图片生成',
    subLabel: 'AI绘画、设计素材',
    icon: 'ri:image-fill',
    color: '#f97316',
    bg: 'bg-orange-50 dark:bg-orange-900/20',
    action: 'image'
  },
  {
    id: '5',
    label: '翻译',
    subLabel: '多语言、文档翻译',
    icon: 'ri:translate',
    color: '#14b8a6',
    bg: 'bg-teal-50 dark:bg-teal-900/20',
    action: 'translate'
  },
  {
    id: '6',
    label: '代码专家',
    subLabel: '代码生成、Bug修复',
    icon: 'ri:code-box-fill',
    color: '#6366f1',
    bg: 'bg-indigo-50 dark:bg-indigo-900/20',
    action: 'code'
  },
  {
    id: '7',
    label: '数据分析',
    subLabel: '图表生成、趋势分析',
    icon: 'ri:bar-chart-fill',
    color: '#ec4899',
    bg: 'bg-pink-50 dark:bg-pink-900/20',
    action: 'data'
  },
  {
    id: '8',
    label: 'PPT生成',
    subLabel: '一键生成演示文稿',
    icon: 'ri:slideshow-fill',
    color: '#f43f5e',
    bg: 'bg-rose-50 dark:bg-rose-900/20',
    action: 'ppt'
  }
]

const emit = defineEmits<{
  (e: 'action', action: string): void
}>()

function handleClick(action: string) {
  emit('action', action)
}
</script>

<template>
  <div class="mb-10">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-bold flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <SvgIcon icon="ri:rocket-2-fill" class="text-green-500 text-xl" />
        快捷入口
      </h2>
      <a href="#" class="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center">
        <SvgIcon icon="ri:edit-box-line" class="mr-1" />
        自定义
      </a>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div 
        v-for="item in items" 
        :key="item.id"
        class="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 cursor-pointer group flex items-center gap-4"
        @click="handleClick(item.action)"
      >
        <div 
          class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
          :class="item.bg"
        >
          <SvgIcon :icon="item.icon" class="text-2xl" :style="{ color: item.color }" />
        </div>
        <div class="flex-1 min-w-0">
          <h3 class="text-sm font-bold text-gray-800 dark:text-gray-100 mb-1 group-hover:text-blue-600 transition-colors">{{ item.label }}</h3>
          <p class="text-xs text-gray-400 truncate">{{ item.subLabel }}</p>
        </div>
      </div>
    </div>
  </div>
</template>