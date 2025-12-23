<script setup lang="ts">
/**
 * 办公助手组件
 * 展示办公工具快捷入口
 */
import { NGrid, NGi } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface Tool {
  id: string
  label: string
  icon: string
  color: string
}

const tools: Tool[] = [
  { id: '1', label: 'Word转PDF', icon: 'ri:file-word-line', color: '#ef4444' },
  { id: '2', label: 'Excel转PDF', icon: 'ri:file-excel-line', color: '#10b981' },
  { id: '3', label: 'Excel转PDF', icon: 'ri:file-ppt-line', color: '#f97316' },
  { id: '4', label: '图片转PDF', icon: 'ri:image-line', color: '#ec4899' },
  { id: '5', label: 'PDF转Word', icon: 'ri:file-pdf-line', color: '#3b82f6' },
  { id: '6', label: 'PDF转Excel', icon: 'ri:file-excel-2-line', color: '#10b981' },
  { id: '7', label: 'PDF转PPT', icon: 'ri:file-ppt-2-line', color: '#f97316' },
  { id: '8', label: 'PDF合并', icon: 'ri:file-copy-2-line', color: '#8b5cf6' },
]

const emit = defineEmits<{
  (e: 'click', id: string): void
}>()
</script>

<template>
  <div class="mb-10">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-bold flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <SvgIcon icon="ri:briefcase-4-fill" class="text-emerald-500 text-xl" />
        办公助手
      </h2>
      <a href="#" class="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center">
        查看更多
        <SvgIcon icon="ri:arrow-right-s-line" class="ml-1" />
      </a>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
      <div 
        v-for="item in tools" 
        :key="item.id"
        class="bg-white dark:bg-gray-800 p-3 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 cursor-pointer group flex items-center gap-2"
        @click="emit('click', item.id)"
      >
        <div 
          class="w-8 h-8 rounded-lg bg-gray-50 dark:bg-gray-700 flex items-center justify-center shrink-0 group-hover:bg-white dark:group-hover:bg-gray-600 transition-colors"
        >
          <SvgIcon :icon="item.icon" class="text-lg" :style="{ color: item.color }" />
        </div>
        <span class="text-xs font-medium text-gray-700 dark:text-gray-200 group-hover:text-gray-900 dark:group-hover:text-white truncate">{{ item.label }}</span>
      </div>
    </div>
  </div>
</template>