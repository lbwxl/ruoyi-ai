<script setup lang="ts">
import { computed, ref, onMounted, watch } from 'vue'
import { NButton, NIcon, NScrollbar } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import {
  HomeOutline,
  AddOutline,
  TimeOutline,
  DocumentTextOutline,
  BookmarkOutline,
  StarOutline,
  FolderOpenOutline,
  SettingsOutline,
  TrashOutline,
  MenuOutline,
  AppsOutline,
} from '@vicons/ionicons5'

interface Props {
  collapsed?: boolean
  activeItem?: string
}

interface Emits {
  (e: 'toggle'): void
  (e: 'menuClick', key: string): void
}

interface Assistant {
  id: string
  label: string
  icon: string
  key: string
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
  activeItem: '首页',
})

const emit = defineEmits<Emits>()

const systemMenuItems = [
  { icon: HomeOutline, label: '首页', key: 'home' },
  { icon: TimeOutline, label: '最近', key: 'recent' },
  { icon: DocumentTextOutline, label: '我创建的', key: 'created' },
  { icon: BookmarkOutline, label: '知识库', key: 'knowledge' },
  { icon: StarOutline, label: '我的收藏', key: 'favorites' },
  { icon: FolderOpenOutline, label: '我的收藏库', key: 'collection' },
  { icon: SettingsOutline, label: '组长信箱', key: 'mailbox' },
  { icon: FolderOpenOutline, label: '办公模板', key: 'templates' },
  { icon: TrashOutline, label: '回收站', key: 'trash' },
]

import AssistantModal from './AssistantModal.vue'

// Mock Assistants Data - in real app, fetch from store/API
const defaultAssistants: Assistant[] = [
  { id: '1', label: '周报生成助手', icon: 'ri:file-list-3-line', key: 'assistant-1' },
  { id: '2', label: '多语言翻译', icon: 'ri:translate-2', key: 'assistant-2' },
  { id: '3', label: '代码审查官', icon: 'ri:code-s-slash-line', key: 'assistant-3' },
]

const assistants = ref<Assistant[]>([])
const showAssistantModal = ref(false)

onMounted(() => {
  const stored = localStorage.getItem('home-assistants')
  if (stored) {
    assistants.value = JSON.parse(stored)
  } else {
    assistants.value = defaultAssistants
  }
})

watch(assistants, (newVal) => {
  localStorage.setItem('home-assistants', JSON.stringify(newVal))
}, { deep: true })

const sidebarWidth = computed(() => props.collapsed ? '64px' : '240px')
const installedAssistantIds = computed(() => assistants.value.map(a => a.id))

function handleMenuClick(label: string) {
  emit('menuClick', label)
}

function handleNewClick() {
  emit('menuClick', '新建')
}

// Drag and Drop Logic
const draggedItem = ref<Assistant | null>(null)

function handleDragStart(item: Assistant) {
  draggedItem.value = item
}

function handleDragOver(e: DragEvent) {
  e.preventDefault() // Necessary to allow dropping
}

function handleDrop(targetItem: Assistant) {
  if (draggedItem.value && draggedItem.value.id !== targetItem.id) {
    const fromIndex = assistants.value.findIndex(i => i.id === draggedItem.value?.id)
    const toIndex = assistants.value.findIndex(i => i.id === targetItem.id)
    if (fromIndex !== -1 && toIndex !== -1) {
      const item = assistants.value.splice(fromIndex, 1)[0]
      assistants.value.splice(toIndex, 0, item)
    }
  }
  draggedItem.value = null
}

function handleAddAssistant() {
  showAssistantModal.value = true
}

function onAddAssistant(item: any) {
  // Check if already exists (should be handled by disabled button but double check)
  if (assistants.value.some(a => a.id === item.id)) return
  
  assistants.value.push({
    id: item.id,
    label: item.label,
    icon: item.icon,
    key: `assistant-${item.id}`
  })
}
</script>

<template>
  <div class="sidebar" :style="{ width: sidebarWidth }">
    <div class="sidebar-header">
      <div class="logo-section">
        <div class="logo-icon">
          <NIcon :component="HomeOutline" size="16" color="#fff" />
        </div>
        <span v-if="!collapsed" class="logo-text">首页</span>
      </div>
      <NButton quaternary circle size="small" @click="emit('toggle')">
        <template #icon>
          <NIcon :component="MenuOutline" />
        </template>
      </NButton>
    </div>

    <div class="new-button-wrapper">
      <NButton
        type="primary"
        :block="!collapsed"
        :circle="collapsed"
        class="new-button"
        @click="handleNewClick"
      >
        <template #icon>
          <NIcon :component="AddOutline" />
        </template>
        <span v-if="!collapsed">新建</span>
      </NButton>
    </div>

    <div class="menu-list-container">
      <NScrollbar>
        <div class="menu-section">
          <button
            v-for="item in systemMenuItems"
            :key="item.key"
            class="menu-item"
            :class="{ active: item.label === activeItem }"
            :title="collapsed ? item.label : undefined"
            @click="handleMenuClick(item.label)"
          >
            <NIcon :component="item.icon" size="20" />
            <span v-if="!collapsed" class="menu-label">{{ item.label }}</span>
          </button>
        </div>

        <div class="divider" v-if="!collapsed"></div>

        <div class="assistants-section" v-if="!collapsed || assistants.length > 0">
          <div class="section-header" v-if="!collapsed">
            <span class="section-title">我的助手</span>
            <NButton quaternary circle size="tiny" @click="handleAddAssistant">
              <template #icon>
                <NIcon :component="AddOutline" />
              </template>
            </NButton>
          </div>
          
          <div 
            v-for="item in assistants"
            :key="item.id"
            class="menu-item assistant-item"
            :class="{ active: item.label === activeItem, 'dragging': draggedItem?.id === item.id }"
            draggable="true"
            @dragstart="handleDragStart(item)"
            @dragover="handleDragOver"
            @drop="handleDrop(item)"
            @click="handleMenuClick(item.label)"
            :title="collapsed ? item.label : undefined"
          >
            <SvgIcon :icon="item.icon" class="text-xl" style="width: 1em; height: 1em;" />
            <span v-if="!collapsed" class="menu-label">{{ item.label }}</span>
            <div v-if="!collapsed" class="drag-handle">
              <NIcon :component="AppsOutline" size="14" />
            </div>
          </div>
        </div>
      </NScrollbar>
    </div>
    
    <AssistantModal 
      v-model:show="showAssistantModal" 
      :installed-ids="installedAssistantIds"
      @add="onAddAssistant"
    />
  </div>
</template>

<style scoped>
.sidebar {
  height: 100vh;
  background-color: #f9fafb;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  transition: width 0.2s ease;
  overflow: hidden;
  user-select: none;
}

.sidebar-header {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow: hidden;
}

.logo-icon {
  width: 24px;
  height: 24px;
  background-color: #2563eb;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.logo-text {
  font-size: 14px;
  color: #111827;
  font-weight: 500;
  white-space: nowrap;
}

.new-button-wrapper {
  padding: 0 16px 16px;
  flex-shrink: 0;
}

.new-button {
  background-color: #10b981 !important;
  border-color: #10b981 !important;
}

.new-button:hover {
  background-color: #059669 !important;
  border-color: #059669 !important;
}

.menu-list-container {
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.menu-section {
  padding: 0 8px;
}

.assistants-section {
  padding: 0 8px;
  margin-top: 8px;
}

.divider {
  height: 1px;
  background-color: #e5e7eb;
  margin: 8px 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  margin-bottom: 4px;
}

.section-title {
  font-size: 12px;
  color: #6b7280;
  font-weight: 500;
}

.menu-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  margin-bottom: 4px;
  border: none;
  background: transparent;
  color: #374151;
  cursor: pointer;
  transition: all 0.15s ease;
  font-size: 14px;
  position: relative;
}

.menu-item:hover {
  background-color: #fff;
  color: #111827;
}

.menu-item.active {
  background-color: #fff;
  color: #2563eb;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.menu-item.dragging {
  opacity: 0.5;
  border: 1px dashed #2563eb;
}

.menu-label {
  white-space: nowrap;
  flex: 1;
  text-align: left;
  overflow: hidden;
  text-overflow: ellipsis;
}

.drag-handle {
  opacity: 0;
  cursor: grab;
  color: #9ca3af;
  transition: opacity 0.2s;
}

.menu-item:hover .drag-handle {
  opacity: 1;
}

html.dark .sidebar {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .logo-text {
  color: #e5e7eb;
}

html.dark .divider {
  background-color: #2d2d30;
}

html.dark .menu-item {
  color: #9ca3af;
}

html.dark .menu-item:hover {
  background-color: #27272a;
  color: #e5e7eb;
}

html.dark .menu-item.active {
  background-color: #27272a;
  color: #60a5fa;
}

html.dark .section-title {
  color: #6b7280;
}
</style>
