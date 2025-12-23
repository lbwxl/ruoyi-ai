<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { NInput, NIcon, NEmpty } from 'naive-ui'
import { SearchOutline, CloseOutline } from '@vicons/ionicons5'
import { useChatStore } from '@/store'

interface Emits {
  (e: 'select', uuid: number): void
}

const emit = defineEmits<Emits>()
const chatStore = useChatStore()

const searchKeyword = ref('')
const isSearching = ref(false)

const filteredHistory = computed(() => {
  if (!searchKeyword.value.trim()) {
    return []
  }
  const keyword = searchKeyword.value.toLowerCase()
  return chatStore.history.filter((item) => {
    return item.title.toLowerCase().includes(keyword)
  })
})

const hasResults = computed(() => filteredHistory.value.length > 0)

function handleFocus() {
  isSearching.value = true
}

function handleClear() {
  searchKeyword.value = ''
  isSearching.value = false
}

function handleSelect(uuid: number) {
  emit('select', uuid)
  handleClear()
}

/**
 * 高亮关键词
 */
function highlightKeyword(text: string): string {
  if (!searchKeyword.value.trim()) {
    return text
  }
  const keyword = searchKeyword.value
  const regex = new RegExp(`(${keyword})`, 'gi')
  return text.replace(regex, '<mark class="search-highlight">$1</mark>')
}

watch(searchKeyword, (val) => {
  isSearching.value = val.length > 0
})
</script>

<template>
  <div class="search-box">
    <NInput
      v-model:value="searchKeyword"
      placeholder="搜索历史对话"
      clearable
      size="small"
      @focus="handleFocus"
      @clear="handleClear"
    >
      <template #prefix>
        <NIcon :component="SearchOutline" />
      </template>
    </NInput>

    <div v-if="isSearching" class="search-results">
      <div v-if="hasResults" class="results-list">
        <div
          v-for="item in filteredHistory"
          :key="item.uuid"
          class="result-item"
          @click="handleSelect(item.uuid)"
        >
          <span v-html="highlightKeyword(item.title)" />
        </div>
      </div>
      <div v-else-if="searchKeyword.trim()" class="no-results">
        <NEmpty size="small" description="未找到相关对话" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.search-box {
  position: relative;
  margin-bottom: 12px;
}

.search-results {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  z-index: 100;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  max-height: 300px;
  overflow-y: auto;
  margin-top: 4px;
}

.results-list {
  padding: 4px;
}

.result-item {
  padding: 8px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #374151;
  transition: background-color 0.15s ease;
}

.result-item:hover {
  background-color: #f3f4f6;
}

.no-results {
  padding: 16px;
}

:deep(.search-highlight) {
  background-color: #fef08a;
  color: #854d0e;
  padding: 0 2px;
  border-radius: 2px;
}

html.dark .search-results {
  background-color: #27272a;
  border-color: #3f3f46;
}

html.dark .result-item {
  color: #e5e7eb;
}

html.dark .result-item:hover {
  background-color: #3f3f46;
}

html.dark :deep(.search-highlight) {
  background-color: #854d0e;
  color: #fef08a;
}
</style>
