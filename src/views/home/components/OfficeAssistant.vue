<script setup lang="ts">
import { ref } from 'vue'
import { NIcon } from 'naive-ui'
import {
  ChevronForwardOutline,
  DocumentTextOutline,
  GridOutline,
} from '@vicons/ionicons5'

interface Tool {
  id: string
  icon: any
  title: string
  color: string
}

const tools = ref<Tool[]>([
  { id: '1', icon: DocumentTextOutline, title: 'Word转PDF', color: 'bg-blue' },
  { id: '2', icon: GridOutline, title: 'Excel转PDF', color: 'bg-emerald' },
  { id: '3', icon: DocumentTextOutline, title: '对外转Excel', color: 'bg-purple' },
  { id: '4', icon: DocumentTextOutline, title: '对外转PDF', color: 'bg-orange' },
  { id: '5', icon: DocumentTextOutline, title: 'PDF转Word', color: 'bg-blue' },
  { id: '6', icon: GridOutline, title: 'PDF转Excel', color: 'bg-emerald' },
  { id: '7', icon: DocumentTextOutline, title: 'PDF转PPT', color: 'bg-orange' },
  { id: '8', icon: DocumentTextOutline, title: 'PDF合并', color: 'bg-blue' },
])

function handleToolClick(tool: Tool) {
  router.push('/office')
}

function handleViewMore() {
  router.push('/office')
}
</script>

<template>
  <div class="office-assistant-section">
    <div class="section-header">
      <div class="section-title">
        <div class="title-indicator" />
        <h2>办公助手</h2>
      </div>
      <button class="more-button" @click="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" size="16" />
      </button>
    </div>

    <div class="tools-grid">
      <div
        v-for="tool in tools"
        :key="tool.id"
        class="tool-card"
        @click="handleToolClick(tool)"
      >
        <div class="tool-icon" :class="tool.color">
          <NIcon :component="tool.icon" size="20" />
        </div>
        <div class="tool-content">
          <h4 class="tool-title">{{ tool.title }}</h4>
        </div>
        <NIcon :component="ChevronForwardOutline" size="16" class="tool-arrow" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.office-assistant-section {
  margin-bottom: 24px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-indicator {
  width: 4px;
  height: 20px;
  background-color: #10b981;
  border-radius: 2px;
}

.section-title h2 {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.more-button {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 14px;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.15s ease;
}

.more-button:hover {
  color: #374151;
  background-color: #f3f4f6;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.tool-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.tool-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #d1d5db;
}

.tool-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: #fff;
}

.tool-icon.bg-blue {
  background-color: #3b82f6;
}

.tool-icon.bg-emerald {
  background-color: #10b981;
}

.tool-icon.bg-purple {
  background-color: #8b5cf6;
}

.tool-icon.bg-orange {
  background-color: #f97316;
}

.tool-content {
  flex: 1;
}

.tool-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin: 0;
}

.tool-arrow {
  color: #9ca3af;
}

html.dark .section-title h2 {
  color: #f3f4f6;
}

html.dark .more-button {
  color: #9ca3af;
}

html.dark .more-button:hover {
  color: #e5e7eb;
  background-color: #27272a;
}

html.dark .tool-card {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .tool-card:hover {
  border-color: #3f3f46;
}

html.dark .tool-title {
  color: #f3f4f6;
}

@media (max-width: 1024px) {
  .tools-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .tools-grid {
    grid-template-columns: 1fr;
  }
}
</style>
