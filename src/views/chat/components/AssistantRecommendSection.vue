<script setup lang="ts">
/**
 * 为你推荐 - 助手组件
 * 展示推荐的AI助手卡片
 */
import { NGrid, NGi } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface Assistant {
  id: string
  title: string
  desc: string
  icon: string
  color: string
  bg: string
}

const assistants: Assistant[] = [
  {
    id: '1',
    title: '合同助手',
    desc: '合同审核工具',
    icon: 'ri:file-list-3-fill',
    color: '#3b82f6',
    bg: 'bg-blue-600'
  },
  {
    id: '2',
    title: '招标方案',
    desc: '合同审核工具',
    icon: 'ri:file-text-fill',
    color: '#10b981',
    bg: 'bg-emerald-500'
  },
  {
    id: '3',
    title: '投标方案',
    desc: '投标审核工具',
    icon: 'ri:file-shred-fill',
    color: '#8b5cf6',
    bg: 'bg-violet-500'
  },
  {
    id: '4',
    title: '投标方案',
    desc: '投标审核工具',
    icon: 'ri:file-search-fill',
    color: '#f59e0b',
    bg: 'bg-amber-500'
  },
  {
    id: '5',
    title: '投标方案',
    desc: '投标审核工具',
    icon: 'ri:file-shield-2-fill',
    color: '#ef4444',
    bg: 'bg-red-500'
  }
]

const emit = defineEmits<{
  (e: 'click', id: string): void
}>()
</script>

<template>
  <div class="mb-10">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-bold flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <SvgIcon icon="ri:magic-fill" class="text-emerald-500 text-xl" />
        为你推荐
      </h2>
      <div class="flex items-center text-xs text-gray-400">
        助手
      </div>
    </div>

    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      <div 
        v-for="item in assistants" 
        :key="item.id"
        class="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col items-center text-center"
        @click="emit('click', item.id)"
      >
        <div 
          class="w-10 h-10 rounded-lg flex items-center justify-center text-white mb-3 shadow-md group-hover:scale-110 transition-transform"
          :class="item.bg"
        >
          <SvgIcon :icon="item.icon" class="text-xl" />
        </div>
        <h3 class="text-sm font-bold text-gray-800 dark:text-gray-100 mb-1 group-hover:text-blue-600 transition-colors">{{ item.title }}</h3>
        <p class="text-xs text-gray-400 truncate w-full">{{ item.desc }}</p>
      </div>
    </div>
  </div>
</template>