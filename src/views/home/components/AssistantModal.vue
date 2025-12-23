<script setup lang="ts">
import { ref, computed } from 'vue'
import { NModal, NInput, NGrid, NGi, NCard, NButton, NIcon, NTabs, NTabPane, NSpace, NTag } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { SearchOutline, AddOutline, CheckmarkOutline } from '@vicons/ionicons5'

interface Assistant {
  id: string
  label: string
  icon: string
  description: string
  category: string
  tags: string[]
  installed?: boolean
}

interface Props {
  show: boolean
  installedIds: string[]
}

interface Emits {
  (e: 'update:show', value: boolean): void
  (e: 'add', assistant: Assistant): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const activeTab = ref('all')
const searchQuery = ref('')

// Mock Data for Assistant Market
const allAssistants: Assistant[] = [
  { 
    id: 'assistant-1', 
    label: '周报生成助手', 
    icon: 'ri:file-list-3-line', 
    description: '自动收集本周工作内容，生成标准周报格式。',
    category: 'efficiency',
    tags: ['办公', '写作']
  },
  { 
    id: 'assistant-2', 
    label: '多语言翻译', 
    icon: 'ri:translate-2', 
    description: '支持多种语言互译，保持原文格式和语境。',
    category: 'tool',
    tags: ['翻译', '语言']
  },
  { 
    id: 'assistant-3', 
    label: '代码审查官', 
    icon: 'ri:code-s-slash-line', 
    description: '分析代码质量，提出优化建议和潜在Bug预警。',
    category: 'dev',
    tags: ['编程', '开发']
  },
  { 
    id: 'assistant-4', 
    label: '会议纪要小秘', 
    icon: 'ri:mic-line', 
    description: '实时记录会议内容，自动整理重点和待办事项。',
    category: 'efficiency',
    tags: ['会议', '记录']
  },
  { 
    id: 'assistant-5', 
    label: '创意绘图师', 
    icon: 'ri:palette-line', 
    description: '根据描述生成高质量图片，支持多种艺术风格。',
    category: 'creative',
    tags: ['绘图', '设计']
  },
  { 
    id: 'assistant-6', 
    label: '数据分析专家', 
    icon: 'ri:bar-chart-box-line', 
    description: '上传Excel/CSV数据，自动生成分析报告和图表。',
    category: 'data',
    tags: ['数据', '分析']
  },
  { 
    id: 'assistant-7', 
    label: '法律咨询顾问', 
    icon: 'ri:scales-3-line', 
    description: '提供基础法律法规查询和合同风险评估。',
    category: 'professional',
    tags: ['法律', '咨询']
  },
  { 
    id: 'assistant-8', 
    label: '健康生活向导', 
    icon: 'ri:heart-pulse-line', 
    description: '提供饮食建议、运动计划和健康知识科普。',
    category: 'life',
    tags: ['健康', '生活']
  }
]

const filteredAssistants = computed(() => {
  let result = allAssistants
  
  // Filter by category
  if (activeTab.value !== 'all') {
    result = result.filter(a => a.category === activeTab.value)
  }
  
  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    result = result.filter(a => 
      a.label.toLowerCase().includes(query) || 
      a.description.toLowerCase().includes(query) ||
      a.tags.some(t => t.toLowerCase().includes(query))
    )
  }
  
  return result
})

function isInstalled(id: string) {
  return props.installedIds.includes(id)
}

function handleAdd(item: Assistant) {
  emit('add', item)
}

function handleClose() {
  emit('update:show', false)
}
</script>

<template>
  <NModal
    :show="show"
    @update:show="(val) => emit('update:show', val)"
    preset="card"
    title="助手中心"
    class="assistant-modal"
    :style="{ width: '800px', height: '600px' }"
  >
    <div class="modal-content">
      <div class="header-actions">
        <NInput v-model:value="searchQuery" placeholder="搜索助手..." class="search-input">
          <template #prefix>
            <NIcon :component="SearchOutline" />
          </template>
        </NInput>
      </div>
      
      <NTabs v-model:value="activeTab" type="line" animated>
        <NTabPane name="all" tab="全部" />
        <NTabPane name="efficiency" tab="效率工具" />
        <NTabPane name="dev" tab="开发编程" />
        <NTabPane name="creative" tab="创意设计" />
        <NTabPane name="data" tab="数据分析" />
        <NTabPane name="life" tab="生活服务" />
      </NTabs>
      
      <div class="assistants-grid-wrapper">
        <NGrid :x-gap="16" :y-gap="16" cols="1 s:2 m:3" responsive="screen">
          <NGi v-for="item in filteredAssistants" :key="item.id">
            <NCard hoverable class="assistant-card">
              <div class="card-header">
                <div class="icon-wrapper">
                  <SvgIcon :icon="item.icon" class="text-2xl" style="width: 1.5em; height: 1.5em;" />
                </div>
                <div class="title-info">
                  <div class="title">{{ item.label }}</div>
                  <div class="tags">
                    <NTag v-for="tag in item.tags" :key="tag" size="small" :bordered="false" class="tag">
                      {{ tag }}
                    </NTag>
                  </div>
                </div>
              </div>
              <div class="description" :title="item.description">
                {{ item.description }}
              </div>
              <div class="card-footer">
                <NButton 
                  v-if="!isInstalled(item.id)" 
                  type="primary" 
                  ghost 
                  size="small" 
                  class="add-btn"
                  @click="handleAdd(item)"
                >
                  <template #icon>
                    <NIcon :component="AddOutline" />
                  </template>
                  添加
                </NButton>
                <NButton v-else disabled size="small" class="add-btn">
                  <template #icon>
                    <NIcon :component="CheckmarkOutline" />
                  </template>
                  已添加
                </NButton>
              </div>
            </NCard>
          </NGi>
        </NGrid>
        
        <div v-if="filteredAssistants.length === 0" class="empty-state">
          <p>未找到相关助手</p>
        </div>
      </div>
    </div>
  </NModal>
</template>

<style scoped>
.assistant-modal {
  display: flex;
  flex-direction: column;
}

.modal-content {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header-actions {
  margin-bottom: 16px;
}

.search-input {
  max-width: 300px;
}

.assistants-grid-wrapper {
  flex: 1;
  overflow-y: auto;
  padding: 16px 4px;
}

.assistant-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.card-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.icon-wrapper {
  width: 40px;
  height: 40px;
  background-color: var(--n-color-modal);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  border: 1px solid var(--n-border-color);
  color: var(--n-primary-color);
}

.title-info {
  flex: 1;
  overflow: hidden;
}

.title {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tags {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

.tag {
  font-size: 10px;
  height: 18px;
  padding: 0 4px;
}

.description {
  font-size: 12px;
  color: var(--n-text-color-3);
  margin-bottom: 16px;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  height: 36px;
}

.card-footer {
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
}

.empty-state {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  color: var(--n-text-color-3);
}
</style>
