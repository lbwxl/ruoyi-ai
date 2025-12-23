<script setup lang="ts">
/**
 * 最近编辑组件
 * 展示用户最近编辑的文档列表
 */
import { ref } from 'vue'
import { NIcon, NGrid, NGi } from 'naive-ui'
import { ChevronForwardOutline } from '@vicons/ionicons5'
import { SvgIcon } from '@/components/common'

interface Document {
  id: string
  title: string
  date: string
  type: 'doc' | 'sheet' | 'slide'
  icon: string
  color: string
}

interface Emits {
  (e: 'item-click', id: string): void
}

const emit = defineEmits<Emits>()

const documents = ref<Document[]>([
  {
    id: '1',
    title: 'Q1季度产品规划方案.docx',
    date: '10分钟前编辑',
    type: 'doc',
    icon: 'ri:file-word-2-line',
    color: '#3b82f6'
  },
  {
    id: '2',
    title: '2024年度预算表.xlsx',
    date: '2小时前编辑',
    type: 'sheet',
    icon: 'ri:file-excel-2-line',
    color: '#10b981'
  },
  {
    id: '3',
    title: '产品发布会演示文稿.pptx',
    date: '昨天编辑',
    type: 'slide',
    icon: 'ri:file-ppt-2-line',
    color: '#f97316'
  },
  {
    id: '4',
    title: '项目周报_20240315.docx',
    date: '3天前编辑',
    type: 'doc',
    icon: 'ri:file-word-2-line',
    color: '#3b82f6'
  },
])

function handleDocumentClick(doc: Document) {
  emit('item-click', doc.id)
}
</script>

<template>
  <div class="mb-0">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-bold flex items-center gap-3 text-gray-800 dark:text-gray-100">
        <div class="w-1 h-6 bg-purple-500 rounded-full"></div>
        最近编辑
      </h2>
      <a href="#" class="text-sm text-gray-500 hover:text-blue-600 transition-colors flex items-center font-medium group" @click.prevent="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" class="ml-1 transition-transform group-hover:translate-x-1" />
      </a>
    </div>

    <NGrid x-gap="24" y-gap="24" cols="1 s:2 m:4" responsive="screen">
      <NGi v-for="doc in documents" :key="doc.id">
        <div 
          class="bg-white dark:bg-gray-800 rounded-2xl p-5 cursor-pointer hover:shadow-lg transition-all duration-300 group border border-gray-100 dark:border-gray-700 flex flex-col h-full"
          @click="handleDocumentClick(doc)"
        >
          <div class="flex items-start gap-4 mb-3">
            <div 
              class="w-12 h-12 rounded-xl bg-gray-50 dark:bg-gray-700 flex items-center justify-center shrink-0 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/20 transition-colors"
              :style="{ color: doc.color }"
            >
              <SvgIcon :icon="doc.icon" class="text-2xl" />
            </div>
            <div class="flex-1 min-w-0 pt-1">
              <div class="font-bold text-gray-900 dark:text-gray-100 truncate group-hover:text-blue-600 transition-colors text-base mb-1">
                {{ doc.title }}
              </div>
              <div class="text-xs text-gray-400 font-medium bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded w-fit">
                {{ doc.type.toUpperCase() }}
              </div>
            </div>
          </div>
          
          <div class="mt-auto pt-3 border-t border-gray-50 dark:border-gray-700/50 flex justify-between items-center text-xs text-gray-400">
            <span>{{ doc.date }}</span>
            <span class="opacity-0 group-hover:opacity-100 transition-opacity text-blue-500 font-medium">继续编辑 -></span>
          </div>
        </div>
      </NGi>
    </NGrid>
  </div>
</template>
