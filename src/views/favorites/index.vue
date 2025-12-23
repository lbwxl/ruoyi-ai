<script setup lang="ts">
import { ref } from 'vue'
import { NInput, NIcon, NTable, NButton, NTag, useMessage } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { SearchOutline, Star, StarOutline } from '@vicons/ionicons5'

const message = useMessage()
const searchQuery = ref('')

interface FavoriteItem {
  id: string
  title: string
  type: 'chat' | 'doc' | 'image'
  source: string
  createTime: string
}

const favorites = ref<FavoriteItem[]>([
  { id: '1', title: '关于AI未来发展的讨论', type: 'chat', source: '智能助手', createTime: '2024-05-20 10:30' },
  { id: '2', title: '2024年度产品规划.pdf', type: 'doc', source: '知识库', createTime: '2024-05-18 15:20' },
  { id: '3', title: '赛博朋克风格城市', type: 'image', source: '画图大师', createTime: '2024-05-19 09:45' },
])

function getIcon(type: string) {
  switch (type) {
    case 'chat': return 'ri:message-3-line'
    case 'doc': return 'ri:file-text-line'
    case 'image': return 'ri:image-line'
    default: return 'ri:file-line'
  }
}

function handleUnfavorite(id: string) {
  favorites.value = favorites.value.filter(item => item.id !== id)
  message.success('已取消收藏')
}

function handleOpen(item: FavoriteItem) {
  message.info(`打开: ${item.title}`)
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">我的收藏</h1>
        <p class="text-gray-500 text-sm mt-1">集中管理您标记的重要内容</p>
      </div>
      <div class="w-64">
        <NInput v-model:value="searchQuery" placeholder="搜索收藏..." round>
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
      </div>
    </div>

    <div class="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex-1">
      <NTable :bordered="false" :single-line="false" class="h-full">
        <thead>
          <tr>
            <th width="50"></th>
            <th>名称</th>
            <th width="150">类型</th>
            <th width="150">来源</th>
            <th width="200">收藏时间</th>
            <th width="100">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in favorites" :key="item.id" class="hover:bg-gray-50 dark:hover:bg-neutral-700/50 cursor-pointer" @click="handleOpen(item)">
            <td class="text-center">
              <SvgIcon :icon="getIcon(item.type)" class="text-lg text-gray-500" />
            </td>
            <td>
              <span class="font-medium text-gray-800 dark:text-gray-200">{{ item.title }}</span>
            </td>
            <td>
              <NTag size="small" :bordered="false">{{ item.type === 'chat' ? '对话' : item.type === 'doc' ? '文档' : '图片' }}</NTag>
            </td>
            <td class="text-gray-500">{{ item.source }}</td>
            <td class="text-gray-500">{{ item.createTime }}</td>
            <td>
              <NButton text type="warning" @click.stop="handleUnfavorite(item.id)">
                <template #icon><NIcon :component="Star" /></template>
              </NButton>
            </td>
          </tr>
        </tbody>
      </NTable>
    </div>
  </div>
</template>
