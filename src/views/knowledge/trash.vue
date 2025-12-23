<script setup lang="ts">
import { ref, onMounted, reactive, h } from 'vue'
import { 
  NButton, NGrid, NGi, NCard, NSpace, NPopconfirm, useMessage, NPagination, NEmpty 
} from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { t } from '@/locales'
// import { getTrashList, restoreKnowledge, deleteKnowledgePermanently, clearTrash } from '@/api/knowledge' 
// Assuming APIs exist or need to be mocked

const message = useMessage()

// Mock Data for Recycle Bin
interface TrashItem {
  id: string
  kname: string
  description: string
  deletedTime: string
  kid: string
}

const trashList = ref<TrashItem[]>([])
const loading = ref(false)

const pagination = reactive({
  page: 1,
  pageSize: 12,
  itemCount: 0,
  pageSizes: [12, 24, 36, 48],
  onUpdatePage: (page: number) => {
    pagination.page = page
    fetchData()
  },
  onUpdatePageSize: (pageSize: number) => {
    pagination.pageSize = pageSize
    pagination.page = 1
    fetchData()
  }
})

async function fetchData() {
  loading.value = true
  // Mock API call
  setTimeout(() => {
    trashList.value = [
      { id: '1', kname: '已删除的知识库 1', description: '这是一个已删除的知识库描述...', deletedTime: '2024-05-20 10:00', kid: 'k1' },
      { id: '2', kname: '旧项目文档', description: '项目已结束，归档删除...', deletedTime: '2024-05-19 15:30', kid: 'k2' },
    ]
    pagination.itemCount = 2
    loading.value = false
  }, 500)
}

async function handleRestore(item: TrashItem) {
  // await restoreKnowledge(item.kid)
  message.success('恢复成功')
  fetchData()
}

async function handleDelete(item: TrashItem) {
  // await deleteKnowledgePermanently(item.kid)
  message.success('彻底删除成功')
  fetchData()
}

async function handleClearTrash() {
  // await clearTrash()
  message.success('回收站已清空')
  fetchData()
}

onMounted(() => {
  fetchData()
})
</script>

<template>
  <div class="page-container">
    <div class="header-panel">
      <h2 class="page-title">回收站</h2>
      <NPopconfirm @positive-click="handleClearTrash">
        <template #trigger>
          <NButton type="error" ghost>
            <template #icon>
              <SvgIcon icon="ri:delete-bin-5-line" />
            </template>
            清空回收站
          </NButton>
        </template>
        确定要清空回收站吗？此操作不可恢复。
      </NPopconfirm>
    </div>

    <div class="content-panel">
      <div v-if="loading" class="loading-state">
        <!-- Add loading spinner if needed -->
      </div>
      
      <div v-else-if="trashList.length > 0" class="knowledge-card-list">
        <NGrid :x-gap="16" :y-gap="16" :cols="4" item-responsive responsive="screen">
          <NGi v-for="item in trashList" :key="item.id">
            <NCard :title="item.kname" hoverable class="knowledge-card">
              <template #header-extra>
                <NTag type="error" size="small" bordered>已删除</NTag>
              </template>
              
              <div class="card-meta">
                <span class="card-date">删除时间: {{ item.deletedTime }}</span>
              </div>
              <p class="card-description">{{ item.description }}</p>
              
              <template #action>
                <NSpace justify="end">
                  <NButton size="small" @click="handleRestore(item)" type="primary" ghost>
                    <template #icon><SvgIcon icon="ri:restart-line" /></template>
                    恢复
                  </NButton>
                  <NPopconfirm @positive-click="handleDelete(item)">
                    <template #trigger>
                      <NButton size="small" type="error" ghost>
                        <template #icon><SvgIcon icon="ri:close-circle-line" /></template>
                        彻底删除
                      </NButton>
                    </template>
                    确定彻底删除吗？
                  </NPopconfirm>
                </NSpace>
              </template>
            </NCard>
          </NGi>
        </NGrid>
      </div>
      
      <div v-else class="empty-state">
        <NEmpty description="回收站是空的" />
      </div>

      <div class="pagination-wrapper" v-if="trashList.length > 0">
        <NPagination
          v-model:page="pagination.page"
          :item-count="pagination.itemCount"
          v-model:page-size="pagination.pageSize"
          :page-sizes="pagination.pageSizes"
          show-size-picker
          @update:page="pagination.onUpdatePage"
          @update:page-size="pagination.onUpdatePageSize"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-container {
  min-height: 100vh;
  background-color: var(--n-color-body);
  padding: 24px;
  padding-top: 80px; /* Offset for header if needed */
}

.header-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.knowledge-card {
  border-radius: 12px;
  transition: all 0.3s ease;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.knowledge-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.card-meta {
  font-size: 12px;
  color: #999;
  margin-bottom: 8px;
}

.card-description {
  font-size: 14px;
  color: #666;
  min-height: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  margin-bottom: 16px;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
}

.empty-state {
  padding: 40px;
  display: flex;
  justify-content: center;
}

html.dark .page-title {
  color: #eee;
}

html.dark .card-description {
  color: #aaa;
}
</style>
