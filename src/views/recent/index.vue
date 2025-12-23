<script setup lang="ts">
import { ref } from 'vue'
import { NInput, NIcon, NList, NListItem, NThing, NTag, NButton, useMessage } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { SearchOutline, TimeOutline } from '@vicons/ionicons5'

const message = useMessage()
const searchQuery = ref('')

interface RecentItem {
  id: string
  title: string
  type: string
  path: string
  time: string
  user: string
}

const recentItems = ref<RecentItem[]>([
  { id: '1', title: '项目需求评审会议记录', type: 'doc', path: '/knowledge/docs', time: '10分钟前', user: '我' },
  { id: '2', title: 'Logo设计方案 V2', type: 'image', path: '/draw/gallery', time: '1小时前', user: '我' },
  { id: '3', title: '与"代码助手"的对话', type: 'chat', path: '/chat', time: '今天 09:30', user: '我' },
  { id: '4', title: 'Q2季度营销预算表', type: 'sheet', path: '/office/sheet', time: '昨天 18:20', user: '我' },
  { id: '5', title: '产品发布会演示文稿', type: 'ppt', path: '/office/ppt', time: '昨天 14:15', user: '我' },
])

function getIcon(type: string) {
  const map: Record<string, string> = {
    doc: 'ri:file-word-line',
    sheet: 'ri:file-excel-line',
    ppt: 'ri:file-ppt-line',
    image: 'ri:image-line',
    chat: 'ri:message-3-line'
  }
  return map[type] || 'ri:file-line'
}

function getColor(type: string) {
   const map: Record<string, string> = {
    doc: 'text-blue-600',
    sheet: 'text-green-600',
    ppt: 'text-orange-600',
    image: 'text-purple-600',
    chat: 'text-teal-600'
  }
  return map[type] || 'text-gray-600'
}

function handleOpen(item: RecentItem) {
  message.success(`正在打开: ${item.title}`)
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">最近文件</h1>
        <p class="text-gray-500 text-sm mt-1">快速访问您最近处理过的工作内容</p>
      </div>
      <div class="w-64">
        <NInput v-model:value="searchQuery" placeholder="搜索最近记录..." round>
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
      </div>
    </div>

    <div class="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 flex-1 overflow-hidden flex flex-col">
      <div class="p-4 border-b border-gray-100 dark:border-gray-700 bg-gray-50/50 dark:bg-neutral-800 font-medium text-gray-500 text-sm">
        今天
      </div>
      <div class="overflow-y-auto flex-1 p-2">
        <div 
          v-for="item in recentItems" 
          :key="item.id"
          class="flex items-center p-3 hover:bg-gray-50 dark:hover:bg-neutral-700/50 rounded-lg cursor-pointer transition-colors group"
          @click="handleOpen(item)"
        >
          <div class="w-10 h-10 rounded bg-gray-100 dark:bg-neutral-700 flex items-center justify-center mr-4">
            <SvgIcon :icon="getIcon(item.type)" class="text-xl" :class="getColor(item.type)" />
          </div>
          <div class="flex-1 min-w-0">
            <h4 class="font-medium text-gray-800 dark:text-gray-200 truncate">{{ item.title }}</h4>
            <div class="flex items-center text-xs text-gray-400 mt-1">
              <span class="mr-3">{{ item.path }}</span>
              <span>由 {{ item.user }} 编辑</span>
            </div>
          </div>
          <div class="text-sm text-gray-400 flex items-center">
            <span class="opacity-0 group-hover:opacity-100 transition-opacity mr-4 text-blue-500">打开</span>
            <NIcon :component="TimeOutline" class="mr-1" />
            {{ item.time }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
