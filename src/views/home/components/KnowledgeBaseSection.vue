<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { NIcon, NTag } from 'naive-ui'
import { ChevronForwardOutline, ThumbsUpOutline } from '@vicons/ionicons5'

const router = useRouter()

interface KnowledgeBase {
  id: string
  title: string
  image: string
  likes: number
  tags: string[]
}

const knowledgeBases = ref<KnowledgeBase[]>([
  {
    id: '1',
    title: '财务管理',
    image: 'https://images.unsplash.com/photo-1635351261340-55f437000b21?w=400&h=200&fit=crop',
    likes: 1245,
    tags: ['人事管理', '部门管理', '部门'],
  },
  {
    id: '2',
    title: '部分管理',
    image: 'https://images.unsplash.com/photo-1697382608813-df6eb720164f?w=400&h=200&fit=crop',
    likes: 532,
    tags: ['内部部门', '部门管理', '新员指导'],
  },
  {
    id: '3',
    title: '文档资料',
    image: 'https://images.unsplash.com/photo-1706528010331-0f12582db334?w=400&h=200&fit=crop',
    likes: 1678,
    tags: ['法律架构', '部门架构', '部门指导'],
  },
])

function handleKnowledgeClick(kb: KnowledgeBase) {
  router.push('/knowledge')
}

function handleViewMore() {
  router.push('/knowledge')
}
</script>

<template>
  <div class="knowledge-base-section">
    <div class="section-header">
      <div class="section-title">
        <div class="title-indicator" />
        <h2>资料库</h2>
      </div>
      <button class="more-button" @click="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" size="16" />
      </button>
    </div>

    <div class="knowledge-grid">
      <div
        v-for="kb in knowledgeBases"
        :key="kb.id"
        class="knowledge-card"
        @click="handleKnowledgeClick(kb)"
      >
        <div class="card-image">
          <img :src="kb.image" :alt="kb.title" />
        </div>
        <div class="card-body">
          <div class="card-header">
            <h3 class="card-title">{{ kb.title }}</h3>
            <span class="likes-count">
              <NIcon :component="ThumbsUpOutline" size="14" />
              {{ kb.likes }}赞
            </span>
          </div>
          <div class="card-tags">
            <NTag
              v-for="(tag, index) in kb.tags"
              :key="index"
              size="small"
              :bordered="false"
            >
              {{ tag }}
            </NTag>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.knowledge-base-section {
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

.knowledge-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.knowledge-card {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s ease;
}

.knowledge-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #d1d5db;
}

.card-image {
  width: 100%;
  height: 160px;
  overflow: hidden;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.card-body {
  padding: 16px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12px;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin: 0;
}

.likes-count {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  color: #6b7280;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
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

html.dark .knowledge-card {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .knowledge-card:hover {
  border-color: #3f3f46;
}

html.dark .card-title {
  color: #f3f4f6;
}

html.dark .likes-count {
  color: #9ca3af;
}

@media (max-width: 1024px) {
  .knowledge-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .knowledge-grid {
    grid-template-columns: 1fr;
  }
}
</style>
