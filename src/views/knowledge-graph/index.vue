<script setup lang="ts">
import { ref } from 'vue'
import { NButton, NInput, NIcon, NGrid, NGi, NCard, NSpace, NTag, NDropdown, useMessage } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { SearchOutline, AddOutline, EllipsisHorizontal, GridOutline, ListOutline } from '@vicons/ionicons5'

const message = useMessage()
const viewMode = ref<'grid' | 'list'>('grid')
const searchQuery = ref('')

interface GraphItem {
  id: string
  title: string
  description: string
  nodeCount: number
  edgeCount: number
  updateTime: string
  status: 'active' | 'building' | 'error'
  tags: string[]
}

const graphs = ref<GraphItem[]>([
  {
    id: '1',
    title: '企业架构图谱',
    description: '包含公司组织架构、部门关系及核心人员脉络。',
    nodeCount: 124,
    edgeCount: 342,
    updateTime: '2024-05-20 14:30',
    status: 'active',
    tags: ['组织', '管理']
  },
  {
    id: '2',
    title: '产品技术栈依赖',
    description: '前端、后端及中间件的技术选型与依赖关系分析。',
    nodeCount: 56,
    edgeCount: 89,
    updateTime: '2024-05-19 09:15',
    status: 'active',
    tags: ['技术', '架构']
  },
  {
    id: '3',
    title: '行业知识库构建',
    description: '正在从非结构化文档中提取实体和关系...',
    nodeCount: 0,
    edgeCount: 0,
    updateTime: '2024-05-20 16:45',
    status: 'building',
    tags: ['AI', '自动构建']
  }
])

function handleCreate() {
  message.info('打开创建图谱向导')
}

function handleView(id: string) {
  message.success(`查看图谱: ${id}`)
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">知识图谱</h1>
        <p class="text-gray-500 text-sm mt-1">可视化展示实体关系，发现数据潜在价值</p>
      </div>
      <div class="flex gap-3">
        <NInput v-model:value="searchQuery" placeholder="搜索图谱..." class="w-64">
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
        <div class="bg-white dark:bg-neutral-800 rounded p-1 border border-gray-200 dark:border-gray-700 flex">
          <NButton quaternary size="small" :type="viewMode === 'grid' ? 'primary' : 'default'" @click="viewMode = 'grid'">
            <template #icon><NIcon :component="GridOutline" /></template>
          </NButton>
          <NButton quaternary size="small" :type="viewMode === 'list' ? 'primary' : 'default'" @click="viewMode = 'list'">
            <template #icon><NIcon :component="ListOutline" /></template>
          </NButton>
        </div>
        <NButton type="primary" @click="handleCreate">
          <template #icon>
            <NIcon :component="AddOutline" />
          </template>
          新建图谱
        </NButton>
      </div>
    </div>

    <!-- Content -->
    <div v-if="viewMode === 'grid'">
      <NGrid :x-gap="16" :y-gap="16" cols="1 s:2 m:3 l:4" responsive="screen">
        <NGi v-for="item in graphs" :key="item.id">
          <div 
            class="bg-white dark:bg-neutral-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-all cursor-pointer border border-transparent hover:border-blue-500"
            @click="handleView(item.id)"
          >
            <div class="flex justify-between items-start mb-3">
              <div class="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600">
                <SvgIcon icon="ri:mind-map" class="text-xl" />
              </div>
              <NTag :type="item.status === 'active' ? 'success' : 'warning'" size="small" round>
                {{ item.status === 'active' ? '已就绪' : '构建中' }}
              </NTag>
            </div>
            <h3 class="font-bold text-lg text-gray-800 dark:text-gray-100 mb-2">{{ item.title }}</h3>
            <p class="text-gray-500 text-sm line-clamp-2 h-10 mb-4">{{ item.description }}</p>
            
            <div class="flex gap-2 mb-4">
              <NTag v-for="tag in item.tags" :key="tag" size="small" :bordered="false" class="bg-gray-100 dark:bg-neutral-700">
                {{ tag }}
              </NTag>
            </div>

            <div class="flex items-center justify-between text-xs text-gray-400 pt-3 border-t border-gray-100 dark:border-gray-700">
              <div class="flex gap-3">
                <span>{{ item.nodeCount }} 实体</span>
                <span>{{ item.edgeCount }} 关系</span>
              </div>
              <span>{{ item.updateTime }}</span>
            </div>
          </div>
        </NGi>
      </NGrid>
    </div>

    <div v-else class="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
      <!-- Simple List View Implementation -->
      <div v-for="item in graphs" :key="item.id" class="p-4 border-b border-gray-100 dark:border-gray-700 last:border-0 flex items-center hover:bg-gray-50 dark:hover:bg-neutral-700/50 cursor-pointer" @click="handleView(item.id)">
        <div class="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 mr-4">
          <SvgIcon icon="ri:mind-map" class="text-xl" />
        </div>
        <div class="flex-1">
          <h3 class="font-bold text-gray-800 dark:text-gray-100">{{ item.title }}</h3>
          <p class="text-gray-500 text-sm">{{ item.description }}</p>
        </div>
        <div class="flex items-center gap-6 text-sm text-gray-500 mr-4">
          <span>{{ item.nodeCount }} 实体</span>
          <span>{{ item.edgeCount }} 关系</span>
          <span>{{ item.updateTime }}</span>
        </div>
        <NTag :type="item.status === 'active' ? 'success' : 'warning'" size="small" round>
          {{ item.status === 'active' ? '已就绪' : '构建中' }}
        </NTag>
      </div>
    </div>
  </div>
</template>
