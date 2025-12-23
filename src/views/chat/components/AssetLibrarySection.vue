<script setup lang="ts">
/**
 * 素材库组件
 * 展示图片素材列表
 */
import { NGrid, NGi } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface Asset {
  id: string
  title: string
  count: number
  tags: string[]
  image: string
}

const assets: Asset[] = [
  {
    id: '1',
    title: '图片素材',
    count: 3245,
    tags: ['严查档', '标书档', '绿幕', '图档'],
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=250&fit=crop'
  },
  {
    id: '2',
    title: '模板素材',
    count: 3245,
    tags: ['PPT模板', '合同模板', '邮件模板'],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop'
  },
  {
    id: '3',
    title: '文档素材',
    count: 2878,
    tags: ['行业报告', '研究资料', '案例分析'],
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=400&h=250&fit=crop'
  }
]
</script>

<template>
  <div class="mb-10">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-bold flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <SvgIcon icon="ri:gallery-fill" class="text-emerald-500 text-xl" />
        素材库
      </h2>
      <a href="#" class="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center">
        查看更多
        <SvgIcon icon="ri:arrow-right-s-line" class="ml-1" />
      </a>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
      <div 
        v-for="item in assets" 
        :key="item.id"
        class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 cursor-pointer group"
      >
        <div class="h-32 overflow-hidden relative">
          <img :src="item.image" :alt="item.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-4">
             <h3 class="text-white font-bold text-lg">{{ item.title }}</h3>
          </div>
        </div>
        <div class="p-4">
          <div class="flex flex-wrap gap-2 mb-3">
            <span v-for="tag in item.tags" :key="tag" class="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-500 rounded-md">
              {{ tag }}
            </span>
          </div>
          <div class="flex justify-between items-center text-xs text-gray-400">
            <span>{{ item.count }}张</span>
            <span class="group-hover:text-blue-600 transition-colors">浏览 ></span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>