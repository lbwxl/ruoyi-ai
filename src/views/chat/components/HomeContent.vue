<script setup lang="ts">
/**
 * 首页内容容器组件
 * 整合欢迎横幅、数据看板、快捷入口、推荐内容、资料库、最近编辑
 */
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useMessage, NGrid, NGi, NCard, NStatistic, NIcon, NButton } from 'naive-ui'
import { useUserStore } from '@/store'
import HeroBanner from './HeroBanner.vue'
import QuickAccessSection from './QuickAccessSection.vue'
import AssistantRecommendSection from './AssistantRecommendSection.vue'
import KnowledgeBaseSection from './KnowledgeBaseSection.vue'
import AssetLibrarySection from './AssetLibrarySection.vue'
import RecentEdits from './RecentEdits.vue'
import OfficeToolsSection from './OfficeToolsSection.vue'
import { SvgIcon } from '@/components/common'

interface Emits {
  (e: 'search', keyword: string): void
  (e: 'quick-action', action: string): void
  (e: 'assistant-click', assistantId: string): void
}

const emit = defineEmits<Emits>()
const router = useRouter()
const userStore = useUserStore()
const message = useMessage()

const userName = computed(() => {
  return userStore.userInfo?.name || userStore.userInfo?.nickName || userStore.userInfo?.userName || '用户'
})

function handleSearch(keyword: string) {
  emit('search', keyword)
}

function handleQuickAction(action: string) {
  switch (action) {
    case 'upload':
      message.info('打开文件上传窗口')
      break
    case 'create-kb':
      router.push('/knowledge')
      break
    case 'create-workflow':
      router.push('/workflow')
      break
    case 'office':
      router.push('/office')
      break
    case 'write':
    case 'voice':
    case 'read':
    case 'image':
    case 'translate':
    case 'code':
    case 'data':
    case 'ppt':
        message.info(`功能 ${action} 开发中...`)
        break
    default:
      emit('quick-action', action)
  }
}

function handleAssistantClick(id: string) {
    message.info('正在打开助手...')
}

function handleArticleClick(id: string) {
  message.info('正在打开文章详情...')
  // router.push(`/article/${id}`) // Future implementation
}

function handleKnowledgeClick(id: string) {
  router.push('/knowledge')
}

function handleDocumentClick(id: string) {
  message.success('正在打开文档...')
  // router.push(`/editor/${id}`) // Future implementation
}

function handleToolClick(id: string) {
    router.push('/office')
}
</script>

<template>
  <div class="home-content h-full overflow-y-auto bg-gray-50/50 dark:bg-gray-900/50">
    <div class="content-wrapper max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <HeroBanner
        :user-name="userName"
        @search="handleSearch"
      />

      <QuickAccessSection @action="handleQuickAction" />
      
      <AssistantRecommendSection @click="handleAssistantClick" />

      <KnowledgeBaseSection @item-click="handleArticleClick" />

      <AssetLibrarySection />

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          <div class="lg:col-span-2">
              <RecentEdits @item-click="handleDocumentClick" />
          </div>
          <div class="lg:col-span-1">
              <!-- Placeholder or another widget -->
          </div>
      </div>

      <OfficeToolsSection @click="handleToolClick" />
    </div>
  </div>
</template>

<style scoped>
.home-content {
  background-color: #f5f7fa;
}

.content-wrapper {
  padding: 24px 20px;
}

html.dark .home-content {
  background-color: #101014;
}
</style>
