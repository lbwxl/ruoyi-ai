<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { NIcon } from 'naive-ui'
import { ChevronForwardOutline } from '@vicons/ionicons5'

const router = useRouter()

interface Document {
  id: string
  title: string
  date: string
  type: string
  image: string
}

const documents = ref<Document[]>([
  {
    id: '1',
    title: '智慧工程任何项用性-第1.docx',
    date: '2025年3月3日更新最新版',
    type: '文档',
    image: 'https://images.unsplash.com/photo-1697382608813-df6eb720164f?w=200&h=160&fit=crop',
  },
  {
    id: '2',
    title: '智慧工程任何项用性-第2.docx',
    date: '2025年3月3日更新最新版',
    type: '文档',
    image: 'https://images.unsplash.com/photo-1697382608813-df6eb720164f?w=200&h=160&fit=crop',
  },
  {
    id: '3',
    title: '智慧工程任何项用性-第3.docx',
    date: '2025年3月3日更新最新版',
    type: '文档',
    image: 'https://images.unsplash.com/photo-1697382608813-df6eb720164f?w=200&h=160&fit=crop',
  },
  {
    id: '4',
    title: '智慧工程任何项用性-第4.docx',
    date: '2025年3月3日更新最新版',
    type: '文档',
    image: 'https://images.unsplash.com/photo-1697382608813-df6eb720164f?w=200&h=160&fit=crop',
  },
])

function handleDocumentClick(doc: Document) {
  router.push('/recent')
}

function handleViewMore() {
  router.push('/recent')
}
</script>

<template>
  <div class="recent-edits-section">
    <div class="section-header">
      <div class="section-title">
        <div class="title-indicator" />
        <h2>最近编辑</h2>
      </div>
      <button class="more-button" @click="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" size="16" />
      </button>
    </div>

    <div class="documents-grid">
      <div
        v-for="doc in documents"
        :key="doc.id"
        class="document-card"
        @click="handleDocumentClick(doc)"
      >
        <div class="card-image">
          <img :src="doc.image" :alt="doc.title" />
        </div>
        <div class="card-body">
          <h4 class="card-title">{{ doc.title }}</h4>
          <p class="card-date">{{ doc.date }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.recent-edits-section {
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

.documents-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.document-card {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s ease;
}

.document-card:hover {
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
  padding: 12px;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin: 0 0 4px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-date {
  font-size: 12px;
  color: #6b7280;
  margin: 0;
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

html.dark .document-card {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .document-card:hover {
  border-color: #3f3f46;
}

html.dark .card-title {
  color: #f3f4f6;
}

html.dark .card-date {
  color: #9ca3af;
}

@media (max-width: 1024px) {
  .documents-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .documents-grid {
    grid-template-columns: 1fr;
  }
}
</style>
