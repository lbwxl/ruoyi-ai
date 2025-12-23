<script setup lang="ts">
import { ref } from 'vue'
import { NButton, NDataTable, NTag, NSpace, useMessage, NPopconfirm } from 'naive-ui'
import { TrashOutline, RefreshOutline } from '@vicons/ionicons5'

const message = useMessage()

interface TrashItem {
  key: string
  name: string
  type: string
  deleteTime: string
  remainDays: number
  size: string
}

const data = ref<TrashItem[]>([
  { key: '1', name: '未命名文档-20240510.docx', type: '文档', deleteTime: '2024-05-20 10:00', remainDays: 29, size: '2.5 MB' },
  { key: '2', name: '旧版知识库备份', type: '知识库', deleteTime: '2024-05-18 16:30', remainDays: 27, size: '156 MB' },
  { key: '3', name: '测试对话记录', type: '对话', deleteTime: '2024-05-15 09:20', remainDays: 24, size: '12 KB' },
])

const columns = [
  { title: '名称', key: 'name' },
  { title: '类型', key: 'type', render: (row: TrashItem) => h(NTag, { size: 'small', bordered: false }, { default: () => row.type }) },
  { title: '大小', key: 'size' },
  { title: '删除时间', key: 'deleteTime' },
  { title: '剩余天数', key: 'remainDays', render: (row: TrashItem) => `${row.remainDays}天` },
  { 
    title: '操作', 
    key: 'actions',
    render: (row: TrashItem) => {
      return h(NSpace, {}, {
        default: () => [
          h(NButton, { size: 'small', secondary: true, type: 'primary', onClick: () => handleRestore(row) }, { default: () => '恢复' }),
          h(NPopconfirm, { onPositiveClick: () => handleDelete(row) }, { 
            trigger: () => h(NButton, { size: 'small', secondary: true, type: 'error' }, { default: () => '彻底删除' }),
            default: () => '确认彻底删除该文件吗？无法找回。'
          })
        ]
      })
    }
  }
]

import { h } from 'vue'

function handleRestore(row: TrashItem) {
  data.value = data.value.filter(item => item.key !== row.key)
  message.success(`已恢复: ${row.name}`)
}

function handleDelete(row: TrashItem) {
  data.value = data.value.filter(item => item.key !== row.key)
  message.success(`已彻底删除: ${row.name}`)
}

function handleEmptyTrash() {
  data.value = []
  message.success('回收站已清空')
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">回收站</h1>
        <p class="text-gray-500 text-sm mt-1">管理已删除的内容，文件保留30天后将自动永久删除</p>
      </div>
      <div>
        <NPopconfirm @positive-click="handleEmptyTrash">
          <template #trigger>
            <NButton type="error" ghost>
              <template #icon><NIcon :component="TrashOutline" /></template>
              清空回收站
            </NButton>
          </template>
          确定要清空回收站吗？所有文件将无法恢复。
        </NPopconfirm>
      </div>
    </div>

    <div class="bg-white dark:bg-neutral-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden flex-1">
      <NDataTable
        :columns="columns"
        :data="data"
        :bordered="false"
        class="h-full"
      />
    </div>
  </div>
</template>
