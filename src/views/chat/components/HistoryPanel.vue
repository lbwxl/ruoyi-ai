<script setup lang="ts">
/**
 * 历史记录面板组件
 * 实现弹窗/面板显示、搜索框、分类标签
 * Requirements: 9.1, 9.2, 9.3, 9.4, 9.5
 */
import { computed, ref, watch } from 'vue'
import { NDrawer, NDrawerContent, NInput, NTabs, NTabPane, NEmpty, NScrollbar } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { useChatStore } from '@/store'
import { filterHistoryByKeyword, groupHistoryByTime } from '@/utils/sidebar'

interface Props {
  visible: boolean
}

interface Emits {
  (e: 'update:visible', value: boolean): void
  (e: 'select', uuid: number): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const chatStore = useChatStore()

// 搜索关键词
const searchKeyword = ref('')

// 当前分类标签
const activeCategory = ref('all')

// 分类标签配置
const categoryTabs = [
  { key: 'all', label: '全部' },
  { key: 'chat', label: '对话' },
  { key: 'assistant', label: '智能体' },
  { key: 'knowledge', label: '知识库' },
]

// 获取历史记录列表
const historyList = computed(() => {
  return chatStore.history || []
})

// 根据搜索关键词过滤历史记录
const filteredHistory = computed(() => {
  if (!searchKeyword.value.trim()) {
    return historyList.value
  }
  return filterHistoryByKeyword(historyList.value, searchKeyword.value)
})

// 按时间分组的历史记录
const groupedHistory = computed(() => {
  return groupHistoryByTime(filteredHistory.value)
})

// 控制抽屉显示
const drawerVisible = computed({
  get: () => props.visible,
  set: (val) => emit('update:visible', val),
})

// 点击历史记录项
function handleItemClick(uuid: number) {
  emit('select', uuid)
  drawerVisible.value = false
}

// 关闭面板时清空搜索
watch(drawerVisible, (val) => {
  if (!val) {
    searchKeyword.value = ''
    activeCategory.value = 'all'
  }
})
</script>

<template>
  <NDrawer
    v-model:show="drawerVisible"
    :width="400"
    placement="left"
    class="history-drawer"
  >
    <NDrawerContent title="历史记录" closable>
      <!-- 搜索框 -->
      <div class="search-section mb-4">
        <NInput
          v-model:value="searchKeyword"
          placeholder="搜索历史记录..."
          clearable
        >
          <template #prefix>
            <SvgIcon icon="ri:search-line" class="text-gray-400" />
          </template>
        </NInput>
      </div>

      <!-- 分类标签 -->
      <NTabs v-model:value="activeCategory" type="line" size="small" class="category-tabs">
        <NTabPane
          v-for="tab in categoryTabs"
          :key="tab.key"
          :name="tab.key"
          :tab="tab.label"
        />
      </NTabs>

      <!-- 历史记录列表 -->
      <NScrollbar class="history-list-container" style="max-height: calc(100vh - 200px)">
        <div v-if="groupedHistory.length === 0" class="empty-state py-8">
          <NEmpty description="暂无历史记录" />
        </div>
        <div v-else class="history-groups">
          <div
            v-for="group in groupedHistory"
            :key="group.label"
            class="history-group mb-4"
          >
            <div class="group-label text-xs text-gray-400 px-2 py-1 mb-1">
              {{ group.label }}
            </div>
            <div
              v-for="item in group.items"
              :key="item.uuid"
              class="history-item flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              @click="handleItemClick(item.uuid)"
            >
              <SvgIcon icon="ri:chat-3-line" class="text-gray-400 mr-3 flex-shrink-0" />
              <span class="item-title text-sm truncate flex-1">{{ item.title }}</span>
            </div>
          </div>
        </div>
      </NScrollbar>
    </NDrawerContent>
  </NDrawer>
</template>

<style scoped>
.history-drawer :deep(.n-drawer-header__main) {
  font-weight: 600;
}

.category-tabs {
  margin-bottom: 16px;
}

.history-item {
  color: #333;
}

html.dark .history-item {
  color: #e5e5e5;
}

.history-item:hover {
  background-color: #f3f4f6;
}

html.dark .history-item:hover {
  background-color: #333;
}

.group-label {
  font-weight: 500;
  color: #9ca3af;
}

html.dark .group-label {
  color: #6b7280;
}
</style>
