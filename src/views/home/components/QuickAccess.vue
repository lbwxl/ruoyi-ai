<script setup lang="ts">
import { ref } from 'vue'
import { NIcon } from 'naive-ui'
import { ChevronForwardOutline } from '@vicons/ionicons5'

interface QuickAccessItem {
  id: string
  icon: string
  title: string
  description: string
  color: string
}

const items = ref<QuickAccessItem[]>([
  {
    id: '1',
    icon: 'clipboard',
    title: '考核管理',
    description: '共有 15 个',
    color: 'bg-emerald',
  },
  {
    id: '2',
    icon: 'chart',
    title: '绩效管理',
    description: '绩效汇总：年报年报',
    color: 'bg-purple',
  },
  {
    id: '3',
    icon: 'trending',
    title: '项目看板',
    description: '正在进行：项目汇总',
    color: 'bg-blue',
  },
  {
    id: '4',
    icon: 'people',
    title: '团队支部',
    description: '内部资料：新员工',
    color: 'bg-orange',
  },
  {
    id: '5',
    icon: 'document',
    title: '周报',
    description: '共有：57项统计',
    color: 'bg-emerald',
  },
  {
    id: '6',
    icon: 'target',
    title: '绩效排行',
    description: '绩效汇总：年报年报',
    color: 'bg-purple',
  },
  {
    id: '7',
    icon: 'analytics',
    title: '项目看板',
    description: '正在进行：项目汇总',
    color: 'bg-blue',
  },
  {
    id: '8',
    icon: 'school',
    title: '团队支部',
    description: '内部资料：新员工',
    color: 'bg-orange',
  },
])

function handleItemClick(item: QuickAccessItem) {
  router.push('/office')
}

function handleCustomize() {
  router.push('/office')
}
</script>

<template>
  <div class="quick-access-section">
    <div class="section-header">
      <div class="section-title">
        <div class="title-indicator" />
        <h2>快捷入口</h2>
      </div>
      <button class="more-button" @click="handleCustomize">
        自定义
        <NIcon :component="ChevronForwardOutline" size="16" />
      </button>
    </div>

    <div class="quick-access-grid">
      <div
        v-for="item in items"
        :key="item.id"
        class="quick-access-card"
        @click="handleItemClick(item)"
      >
        <div class="card-icon" :class="item.color">
          <span class="icon-text">{{ item.title.charAt(0) }}</span>
        </div>
        <div class="card-content">
          <h3 class="card-title">{{ item.title }}</h3>
          <p class="card-description">{{ item.description }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.quick-access-section {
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

.quick-access-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.quick-access-card {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.quick-access-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #d1d5db;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-icon.bg-emerald {
  background-color: #d1fae5;
  color: #059669;
}

.card-icon.bg-purple {
  background-color: #ede9fe;
  color: #7c3aed;
}

.card-icon.bg-blue {
  background-color: #dbeafe;
  color: #2563eb;
}

.card-icon.bg-orange {
  background-color: #ffedd5;
  color: #ea580c;
}

.icon-text {
  font-size: 16px;
  font-weight: 600;
}

.card-content {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin: 0 0 4px;
}

.card-description {
  font-size: 12px;
  color: #6b7280;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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

html.dark .quick-access-card {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .quick-access-card:hover {
  border-color: #3f3f46;
}

html.dark .card-title {
  color: #f3f4f6;
}

html.dark .card-description {
  color: #9ca3af;
}

@media (max-width: 1024px) {
  .quick-access-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .quick-access-grid {
    grid-template-columns: 1fr;
  }
}
</style>
