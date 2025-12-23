<script setup lang="ts">
/**
 * 快捷入口组件
 * 实现4x2网格布局，8个功能卡片
 * Requirements: 5.1, 5.2, 5.3, 5.4, 5.5
 */
import { ref } from 'vue'
import { NGrid, NGi, NCard } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface QuickAccessItem {
  id: string
  icon: string
  title: string
  description: string
  color: string
  action: string
}

interface Emits {
  (e: 'action', action: string): void
}

const emit = defineEmits<Emits>()

const items = ref<QuickAccessItem[]>([
  {
    id: '1',
    icon: 'ri:quill-pen-line',
    title: '帮我写作',
    description: '智能写作助手',
    color: '#8b5cf6',
    action: 'writing',
  },
  {
    id: '2',
    icon: 'ri:mic-line',
    title: '语音助手',
    description: '语音交互对话',
    color: '#ef4444',
    action: 'voice',
  },
  {
    id: '3',
    icon: 'ri:book-read-line',
    title: '阅读理解',
    description: '文档智能分析',
    color: '#3b82f6',
    action: 'reading',
  },
  {
    id: '4',
    icon: 'ri:image-line',
    title: '图片生成',
    description: 'AI绘图创作',
    color: '#f97316',
    action: 'image',
  },
  {
    id: '5',
    icon: 'ri:translate',
    title: '翻译',
    description: '多语言翻译',
    color: '#06b6d4',
    action: 'translate',
  },
  {
    id: '6',
    icon: 'ri:code-line',
    title: '代码助手',
    description: '编程辅助工具',
    color: '#6366f1',
    action: 'code',
  },
  {
    id: '7',
    icon: 'ri:file-list-line',
    title: '文档总结',
    description: '快速提取要点',
    color: '#ec4899',
    action: 'summary',
  },
  {
    id: '8',
    icon: 'ri:question-answer-line',
    title: '智能问答',
    description: '知识库问答',
    color: '#eab308',
    action: 'qa',
  },
])

function handleItemClick(item: QuickAccessItem) {
  emit('action', item.action)
}
</script>

<template>
  <div class="mb-8">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-bold flex items-center gap-2">
        <SvgIcon icon="ri:apps-line" class="text-primary" />
        快捷入口
      </h2>
      <a href="#" class="text-sm text-gray-400 hover:text-primary transition-colors">自定义</a>
    </div>

    <NGrid x-gap="16" y-gap="16" cols="2 s:3 m:4" responsive="screen">
      <NGi v-for="item in items" :key="item.id">
        <div 
          class="bg-white dark:bg-neutral-800 rounded-xl p-4 cursor-pointer hover:shadow-md transition-all duration-300 group border border-transparent hover:border-primary/20"
          @click="handleItemClick(item)"
        >
          <div class="flex items-start gap-3">
            <div 
              class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white shadow-sm group-hover:scale-110 transition-transform"
              :style="{ backgroundColor: item.color }"
            >
              <SvgIcon :icon="item.icon" class="text-xl" />
            </div>
            <div class="flex-1 min-w-0">
              <div class="font-bold text-gray-800 dark:text-gray-100 truncate group-hover:text-primary transition-colors">
                {{ item.title }}
              </div>
              <div class="text-xs text-gray-400 mt-1 truncate">
                {{ item.description }}
              </div>
            </div>
          </div>
        </div>
      </NGi>
    </NGrid>
  </div>
</template>
