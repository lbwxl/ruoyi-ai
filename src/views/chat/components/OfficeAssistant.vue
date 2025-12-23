<script setup lang="ts">
/**
 * 办公助手组件
 * 展示常用办公工具列表
 */
import { ref } from 'vue'
import { NIcon, NGrid, NGi } from 'naive-ui'
import { ChevronForwardOutline } from '@vicons/ionicons5'
import { SvgIcon } from '@/components/common'

interface Tool {
  id: string
  icon: string
  title: string
  color: string
}

interface Emits {
  (e: 'tool-click', id: string): void
}

const emit = defineEmits<Emits>()

const tools = ref<Tool[]>([
  { id: '1', icon: 'ri:file-word-line', title: 'Word转PDF', color: '#3b82f6' },
  { id: '2', icon: 'ri:file-excel-line', title: 'Excel转PDF', color: '#10b981' },
  { id: '3', icon: 'ri:file-ppt-line', title: 'PPT转PDF', color: '#f97316' },
  { id: '4', icon: 'ri:image-line', title: '图片转PDF', color: '#8b5cf6' },
  { id: '5', icon: 'ri:file-pdf-line', title: 'PDF转Word', color: '#ef4444' },
  { id: '6', icon: 'ri:table-line', title: 'PDF转Excel', color: '#10b981' },
  { id: '7', icon: 'ri:slideshow-line', title: 'PDF转PPT', color: '#f97316' },
  { id: '8', icon: 'ri:merge-cells-horizontal', title: 'PDF合并', color: '#6366f1' },
])

function handleToolClick(tool: Tool) {
  emit('tool-click', tool.id)
}

function handleViewMore() {
  // 查看更多办公助手
}
</script>

<template>
  <div class="mb-8">
    <div class="flex items-center justify-between mb-4">
      <h2 class="text-lg font-bold flex items-center gap-2">
        <SvgIcon icon="ri:briefcase-4-line" class="text-primary" />
        办公助手
      </h2>
      <a href="#" class="text-sm text-gray-400 hover:text-primary transition-colors flex items-center" @click.prevent="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" />
      </a>
    </div>

    <NGrid x-gap="16" y-gap="16" cols="2 s:3 m:4" responsive="screen">
      <NGi v-for="tool in tools" :key="tool.id">
        <div 
          class="bg-white dark:bg-neutral-800 rounded-xl p-4 cursor-pointer hover:shadow-md transition-all duration-300 group border border-transparent hover:border-primary/20 flex items-center justify-between"
          @click="handleToolClick(tool)"
        >
          <div class="flex items-center gap-3">
            <div 
              class="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 text-white shadow-sm group-hover:scale-110 transition-transform"
              :style="{ backgroundColor: tool.color }"
            >
              <SvgIcon :icon="tool.icon" class="text-xl" />
            </div>
            <span class="font-medium text-gray-700 dark:text-gray-200 group-hover:text-primary transition-colors">
              {{ tool.title }}
            </span>
          </div>
          <NIcon :component="ChevronForwardOutline" class="text-gray-300 group-hover:text-primary transition-colors opacity-0 group-hover:opacity-100" />
        </div>
      </NGi>
    </NGrid>
  </div>
</template>
