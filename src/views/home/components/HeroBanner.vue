<script setup lang="ts">
import { ref } from 'vue'
import { NInput, NButton, NIcon } from 'naive-ui'
import {
  SearchOutline,
  ServerOutline,
  GridOutline,
  SparklesOutline,
  FolderOpenOutline,
} from '@vicons/ionicons5'

interface Props {
  userName?: string
}

interface Emits {
  (e: 'search', keyword: string): void
}

const props = withDefaults(defineProps<Props>(), {
  userName: '用户',
})

const emit = defineEmits<Emits>()

const searchKeyword = ref('')

const quickActions = [
  { icon: ServerOutline, label: '知识库', key: 'knowledge' },
  { icon: GridOutline, label: '知识模板', key: 'template' },
  { icon: SparklesOutline, label: '智能搜索', key: 'ai-search' },
  { icon: FolderOpenOutline, label: '项目资料', key: 'project' },
]

function handleSearch() {
  emit('search', searchKeyword.value)
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    handleSearch()
  }
}
</script>

<template>
  <div class="hero-banner">
    <div class="banner-decoration left">
      <div class="decoration-box">
        <NIcon :component="ServerOutline" size="48" color="#2563eb" />
      </div>
    </div>

    <div class="banner-decoration right">
      <div class="decoration-box green">
        <NIcon :component="FolderOpenOutline" size="48" color="#059669" />
      </div>
    </div>

    <div class="banner-content">
      <h1 class="greeting">你好，{{ userName }}</h1>

      <div class="search-bar">
        <NInput
          v-model:value="searchKeyword"
          placeholder="输入文字"
          size="large"
          round
          clearable
          class="search-input"
          @keydown="handleKeydown"
        >
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
        <NButton
          type="primary"
          size="large"
          class="search-button"
          @click="handleSearch"
        >
          搜索
        </NButton>
      </div>

      <div class="quick-actions">
        <button
          v-for="action in quickActions"
          :key="action.key"
          class="quick-action-item"
        >
          <NIcon :component="action.icon" size="16" />
          <span>{{ action.label }}</span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.hero-banner {
  background: linear-gradient(135deg, #ecfeff 0%, #dbeafe 50%, #e0f2fe 100%);
  border-radius: 12px;
  padding: 48px 32px;
  margin-bottom: 24px;
  position: relative;
  overflow: hidden;
}

.banner-decoration {
  position: absolute;
  bottom: 32px;
  opacity: 0.8;
}

.banner-decoration.left {
  left: 32px;
}

.banner-decoration.right {
  right: 32px;
}

.decoration-box {
  width: 96px;
  height: 96px;
  background-color: #bfdbfe;
  border-radius: 12px;
  transform: rotate(12deg);
  display: flex;
  align-items: center;
  justify-content: center;
}

.decoration-box.green {
  background-color: #a7f3d0;
  transform: rotate(-12deg);
}

.banner-content {
  position: relative;
  z-index: 10;
  max-width: 640px;
  margin: 0 auto;
  text-align: center;
}

.greeting {
  font-size: 24px;
  font-weight: 500;
  color: #111827;
  margin-bottom: 24px;
}

.search-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.search-input {
  flex: 1;
}

.search-button {
  background-color: #10b981 !important;
  border-color: #10b981 !important;
  padding: 0 24px;
}

.search-button:hover {
  background-color: #059669 !important;
  border-color: #059669 !important;
}

.quick-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 24px;
}

.quick-action-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  background: transparent;
  color: #374151;
  font-size: 14px;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.quick-action-item:hover {
  color: #111827;
  background-color: rgba(255, 255, 255, 0.5);
}

html.dark .hero-banner {
  background: linear-gradient(135deg, #164e63 0%, #1e3a5f 50%, #1e40af 100%);
}

html.dark .greeting {
  color: #f3f4f6;
}

html.dark .decoration-box {
  background-color: rgba(59, 130, 246, 0.3);
}

html.dark .decoration-box.green {
  background-color: rgba(16, 185, 129, 0.3);
}

html.dark .quick-action-item {
  color: #d1d5db;
}

html.dark .quick-action-item:hover {
  color: #f3f4f6;
  background-color: rgba(255, 255, 255, 0.1);
}

@media (max-width: 768px) {
  .banner-decoration {
    display: none;
  }

  .quick-actions {
    flex-wrap: wrap;
    gap: 12px;
  }
}
</style>
