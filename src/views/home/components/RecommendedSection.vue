<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { NIcon, NTag } from 'naive-ui'
import { ChevronForwardOutline, EyeOutline, TimeOutline } from '@vicons/ionicons5'

const router = useRouter()

interface Article {
  id: string
  title: string
  image?: string
  badge?: string
  badgeType?: 'success' | 'info'
  author: string
  avatar: string
  views: number
  time: string
  description: string
}

const featuredArticles = ref<Article[]>([
  {
    id: '1',
    title: '年度评估大会',
    image: 'https://images.unsplash.com/photo-1635351261340-55f437000b21?w=400&h=200&fit=crop',
    author: '张三',
    avatar: '',
    views: 234,
    time: '3小时前',
    description: '举办企业服务评估于2月18日下午3点前，展览部对所推荐内介绍方式进行了审核...',
  },
  {
    id: '2',
    title: '高效办公小技巧',
    badge: '推荐',
    badgeType: 'success',
    author: '李四',
    avatar: '',
    views: 456,
    time: '5小时前',
    description: '举办企业服务评估于2月18日下午3点前，展览部对所推荐内介绍方式进行了审核...',
  },
])

const knowledgeArticles = ref<Article[]>([
  {
    id: '3',
    title: '企业制度应修订政策说明',
    badge: '置顶',
    badgeType: 'success',
    author: '王五',
    avatar: '',
    views: 789,
    time: '1天前',
    description: '举办企业服务评估于2月18日下午3点前，展览部对所推荐内介绍方式进行了审核...',
  },
  {
    id: '4',
    title: '企业制度应修订政策说明',
    author: '赵六',
    avatar: '',
    views: 321,
    time: '2天前',
    description: '举办企业服务评估于2月18日下午3点前，展览部对所推荐内介绍方式进行了审核...',
  },
])

function handleArticleClick(article: Article) {
  router.push('/knowledge')
}

function handleViewMore() {
  router.push('/knowledge')
}
</script>

<template>
  <div class="recommended-section">
    <div class="section-header">
      <div class="section-title">
        <div class="title-indicator" />
        <h2>为你推荐</h2>
      </div>
      <button class="more-button" @click="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" size="16" />
      </button>
    </div>

    <div class="recommended-content">
      <div class="sub-section">
        <h3 class="sub-title">图文</h3>
        <div class="featured-grid">
          <div
            v-for="article in featuredArticles"
            :key="article.id"
            class="featured-card"
            @click="handleArticleClick(article)"
          >
            <div v-if="article.image" class="card-image">
              <img :src="article.image" :alt="article.title" />
            </div>
            <div class="card-body">
              <div class="card-header">
                <h4 class="card-title">{{ article.title }}</h4>
                <NTag v-if="article.badge" type="success" size="small">
                  {{ article.badge }}
                </NTag>
              </div>
              <p class="card-description">{{ article.description }}</p>
              <div class="card-footer">
                <div class="author-info">
                  <div class="author-avatar">
                    {{ article.author.charAt(0) }}
                  </div>
                  <span class="author-name">{{ article.author }}</span>
                </div>
                <div class="article-stats">
                  <span class="stat-item">
                    <NIcon :component="EyeOutline" size="12" />
                    {{ article.views }}浏览
                  </span>
                  <span class="stat-item">
                    <NIcon :component="TimeOutline" size="12" />
                    {{ article.time }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="sub-section">
        <h3 class="sub-title">知识库</h3>
        <div class="knowledge-list">
          <div
            v-for="article in knowledgeArticles"
            :key="article.id"
            class="knowledge-card"
            @click="handleArticleClick(article)"
          >
            <div class="card-header">
              <h4 class="card-title">{{ article.title }}</h4>
              <NTag v-if="article.badge" type="success" size="small">
                {{ article.badge }}
              </NTag>
            </div>
            <p class="card-description">{{ article.description }}</p>
            <div class="card-footer">
              <div class="author-info">
                <div class="author-avatar">
                  {{ article.author.charAt(0) }}
                </div>
                <span class="author-name">{{ article.author }}</span>
              </div>
              <div class="article-stats">
                <span class="stat-item">
                  <NIcon :component="EyeOutline" size="12" />
                  {{ article.views }}浏览
                </span>
                <span class="stat-item">
                  <NIcon :component="TimeOutline" size="12" />
                  {{ article.time }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.recommended-section {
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

.sub-section {
  margin-bottom: 24px;
}

.sub-title {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin: 0 0 12px;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.featured-card {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.15s ease;
}

.featured-card:hover {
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
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #111827;
  margin: 0;
  flex: 1;
}

.card-description {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.author-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.author-avatar {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background-color: #dbeafe;
  color: #2563eb;
  font-size: 10px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
}

.author-name {
  font-size: 12px;
  color: #6b7280;
}

.article-stats {
  display: flex;
  align-items: center;
  gap: 12px;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #6b7280;
}

.knowledge-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.knowledge-card {
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.knowledge-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  border-color: #d1d5db;
}

html.dark .section-title h2 {
  color: #f3f4f6;
}

html.dark .sub-title {
  color: #d1d5db;
}

html.dark .more-button {
  color: #9ca3af;
}

html.dark .more-button:hover {
  color: #e5e7eb;
  background-color: #27272a;
}

html.dark .featured-card,
html.dark .knowledge-card {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .featured-card:hover,
html.dark .knowledge-card:hover {
  border-color: #3f3f46;
}

html.dark .card-title {
  color: #f3f4f6;
}

html.dark .card-description {
  color: #9ca3af;
}

@media (max-width: 768px) {
  .featured-grid {
    grid-template-columns: 1fr;
  }
}
</style>
