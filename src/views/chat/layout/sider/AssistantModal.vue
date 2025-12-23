<script setup lang="ts">
import { ref, computed } from 'vue'
import { NModal, NInput, NIcon, NButton, NEmpty, NScrollbar, useMessage } from 'naive-ui'
import { SearchOutline, AddOutline, CheckmarkOutline } from '@vicons/ionicons5'

interface Assistant {
  id: number
  name: string
  avatar?: string
  description?: string
  category?: string
}

interface Props {
  show: boolean
  addedIds?: number[]
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'add', assistant: Assistant): void
}

const props = withDefaults(defineProps<Props>(), {
  show: false,
  addedIds: () => [],
})

const emit = defineEmits<Emits>()
const message = useMessage()

const searchKeyword = ref('')
const selectedCategory = ref('all')

const categories = [
  { key: 'all', label: '全部' },
  { key: 'general', label: '通用' },
  { key: 'coding', label: '编程' },
  { key: 'writing', label: '写作' },
  { key: 'analysis', label: '分析' },
]

const allAssistants = ref<Assistant[]>([
  { id: 1, name: '通用助手', description: '适用于日常对话和问答', category: 'general' },
  { id: 2, name: '代码助手', description: '编程问题解答和代码生成', category: 'coding' },
  { id: 3, name: '写作助手', description: '文案创作和内容优化', category: 'writing' },
  { id: 4, name: '数据分析师', description: '数据分析和报表解读', category: 'analysis' },
  { id: 5, name: 'Python专家', description: 'Python编程和调试', category: 'coding' },
  { id: 6, name: '文档撰写', description: '技术文档和报告撰写', category: 'writing' },
  { id: 7, name: 'SQL助手', description: '数据库查询和优化', category: 'coding' },
  { id: 8, name: '翻译助手', description: '多语言翻译和润色', category: 'general' },
])

const filteredAssistants = computed(() => {
  let result = allAssistants.value

  if (selectedCategory.value !== 'all') {
    result = result.filter(a => a.category === selectedCategory.value)
  }

  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(a =>
      a.name.toLowerCase().includes(keyword) ||
      a.description?.toLowerCase().includes(keyword)
    )
  }

  return result
})

function isAdded(id: number): boolean {
  return props.addedIds.includes(id)
}

function handleAdd(assistant: Assistant) {
  if (isAdded(assistant.id)) {
    message.warning('该助手已添加')
    return
  }
  emit('add', assistant)
  message.success(`已添加 ${assistant.name}`)
}

function handleClose() {
  emit('update:show', false)
  searchKeyword.value = ''
  selectedCategory.value = 'all'
}
</script>

<template>
  <NModal
    :show="show"
    preset="card"
    title="添加助手"
    style="width: 600px; max-width: 90vw;"
    :bordered="false"
    :segmented="{ content: true }"
    @update:show="handleClose"
  >
    <div class="assistant-modal">
      <div class="modal-header">
        <NInput
          v-model:value="searchKeyword"
          placeholder="搜索助手"
          clearable
        >
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
      </div>

      <div class="category-tabs">
        <button
          v-for="cat in categories"
          :key="cat.key"
          class="category-tab"
          :class="{ active: selectedCategory === cat.key }"
          @click="selectedCategory = cat.key"
        >
          {{ cat.label }}
        </button>
      </div>

      <NScrollbar style="max-height: 400px;">
        <div v-if="filteredAssistants.length === 0" class="empty-state">
          <NEmpty description="未找到相关助手" />
        </div>

        <div v-else class="assistant-grid">
          <div
            v-for="assistant in filteredAssistants"
            :key="assistant.id"
            class="assistant-card"
            :class="{ added: isAdded(assistant.id) }"
          >
            <div class="card-avatar">
              {{ assistant.name.charAt(0) }}
            </div>
            <div class="card-info">
              <div class="card-name">{{ assistant.name }}</div>
              <div class="card-desc">{{ assistant.description }}</div>
            </div>
            <NButton
              v-if="isAdded(assistant.id)"
              size="small"
              disabled
              quaternary
            >
              <template #icon>
                <NIcon :component="CheckmarkOutline" />
              </template>
              已添加
            </NButton>
            <NButton
              v-else
              size="small"
              type="primary"
              @click="handleAdd(assistant)"
            >
              <template #icon>
                <NIcon :component="AddOutline" />
              </template>
              添加
            </NButton>
          </div>
        </div>
      </NScrollbar>
    </div>
  </NModal>
</template>

<style scoped>
.assistant-modal {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-header {
  display: flex;
  gap: 12px;
}

.category-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.category-tab {
  padding: 6px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  background: transparent;
  color: #6b7280;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.category-tab:hover {
  border-color: #3b82f6;
  color: #3b82f6;
}

.category-tab.active {
  background-color: #3b82f6;
  border-color: #3b82f6;
  color: #fff;
}

.empty-state {
  padding: 40px 0;
}

.assistant-grid {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 4px;
}

.assistant-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  transition: all 0.15s ease;
}

.assistant-card:hover {
  border-color: #d1d5db;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.assistant-card.added {
  background-color: #f9fafb;
}

.card-avatar {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 600;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-name {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin-bottom: 2px;
}

.card-desc {
  font-size: 12px;
  color: #6b7280;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

html.dark .category-tab {
  border-color: #3f3f46;
  color: #9ca3af;
}

html.dark .category-tab:hover {
  border-color: #60a5fa;
  color: #60a5fa;
}

html.dark .category-tab.active {
  background-color: #3b82f6;
  border-color: #3b82f6;
}

html.dark .assistant-card {
  border-color: #3f3f46;
}

html.dark .assistant-card:hover {
  border-color: #52525b;
}

html.dark .assistant-card.added {
  background-color: #27272a;
}

html.dark .card-name {
  color: #f3f4f6;
}

html.dark .card-desc {
  color: #9ca3af;
}
</style>
