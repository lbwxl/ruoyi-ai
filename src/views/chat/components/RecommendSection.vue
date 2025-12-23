<script setup lang="ts">
/**
 * 推荐内容组件
 * 展示图文推荐和知识库文章列表
 */
import { ref } from 'vue'
import { NIcon, NTag, NGrid, NGi } from 'naive-ui'
import { ChevronForwardOutline, EyeOutline, TimeOutline } from '@vicons/ionicons5'
import { SvgIcon } from '@/components/common'

interface Article {
  id: string
  title: string
  image?: string
  badge?: string
  badgeType?: 'success' | 'info' | 'warning'
  author: string
  views: number
  time: string
  description: string
}

interface Emits {
  (e: 'article-click', id: string): void
}

const emit = defineEmits<Emits>()

const featuredArticles = ref<Article[]>([
  {
    id: '1',
    title: 'AI 时代的工作效率革命：如何利用工具提升产出',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=200&fit=crop',
    author: '效率达人',
    views: 1234,
    time: '3小时前',
    description: '深入探讨 AI 工具在日常工作中的应用场景，从文档处理到创意生成，全方位提升工作效率。',
  },
  {
    id: '2',
    title: '高效办公小技巧：10个你不知道的 Word 隐藏功能',
    image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=200&fit=crop',
    badge: '推荐',
    badgeType: 'warning',
    author: '办公小助手',
    views: 456,
    time: '5小时前',
    description: '掌握这些 Word 技巧，让你的文档排版更加专业，工作效率翻倍。',
  },
])

const knowledgeArticles = ref<Article[]>([
  {
    id: '3',
    title: '企业知识库建设指南 v2.0',
    badge: '置顶',
    badgeType: 'success',
    author: '知识管理部',
    views: 789,
    time: '1天前',
    description: '系统性介绍企业知识库的搭建流程、内容分类及维护规范，助力企业知识资产沉淀。',
  },
  {
    id: '4',
    title: '新员工入职培训手册',
    author: '人力资源部',
    views: 321,
    time: '2天前',
    description: '包含公司文化、规章制度、办事流程等核心内容，帮助新员工快速融入团队。',
  },
])

function handleArticleClick(article: Article) {
  emit('article-click', article.id)
}
</script>

<template>
  <div class="mb-0">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-xl font-bold flex items-center gap-3 text-gray-800 dark:text-gray-100">
        <div class="w-1 h-6 bg-blue-500 rounded-full"></div>
        为你推荐
      </h2>
      <a href="#" class="text-sm text-gray-500 hover:text-blue-600 transition-colors flex items-center font-medium group" @click.prevent="handleViewMore">
        查看更多
        <NIcon :component="ChevronForwardOutline" class="ml-1 transition-transform group-hover:translate-x-1" />
      </a>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- 左侧图文 -->
      <div class="space-y-4">
        <div 
          v-for="article in featuredArticles" 
          :key="article.id"
          class="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col sm:flex-row h-full sm:h-36 group border border-gray-100 dark:border-gray-700"
          @click="handleArticleClick(article)"
        >
          <div v-if="article.image" class="sm:w-48 h-40 sm:h-full shrink-0 overflow-hidden relative">
            <div class="absolute inset-0 bg-gray-200 animate-pulse" v-if="!article.image"></div>
            <img :src="article.image" :alt="article.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div v-if="article.badge" class="absolute top-2 left-2">
               <NTag :type="article.badgeType || 'success'" size="small" round class="!font-medium shadow-sm">{{ article.badge }}</NTag>
            </div>
          </div>
          <div class="p-5 flex flex-col justify-between flex-1 min-w-0">
            <div>
              <h3 class="font-bold text-gray-900 dark:text-gray-100 text-lg mb-2 line-clamp-1 group-hover:text-blue-600 transition-colors">
                {{ article.title }}
              </h3>
              <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2 leading-relaxed">
                {{ article.description }}
              </p>
            </div>
            <div class="flex items-center text-xs text-gray-400 mt-3 font-medium">
              <span class="text-gray-600 dark:text-gray-300 mr-3">{{ article.author }}</span>
              <span class="flex items-center mr-3"><NIcon :component="EyeOutline" class="mr-1"/> {{ article.views }}</span>
              <span class="flex items-center"><NIcon :component="TimeOutline" class="mr-1"/> {{ article.time }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧列表 -->
      <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col">
        <h3 class="text-base font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
          <span class="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
          知识库精选
        </h3>
        <div class="flex-1 space-y-1">
          <div 
            v-for="(article, index) in knowledgeArticles" 
            :key="article.id"
            class="group p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors"
            @click="handleArticleClick(article)"
          >
            <div class="flex items-start gap-3">
              <span class="text-lg font-bold text-gray-300 dark:text-gray-600 font-mono w-6 text-center group-hover:text-blue-500 transition-colors">{{ index + 1 }}</span>
              <div class="flex-1 min-w-0">
                <h4 class="font-medium text-gray-800 dark:text-gray-200 truncate mb-1 group-hover:text-blue-600 transition-colors">
                  {{ article.title }}
                  <NTag v-if="article.badge" :type="article.badgeType || 'info'" size="small" round class="ml-2 scale-90 origin-left">{{ article.badge }}</NTag>
                </h4>
                <p class="text-xs text-gray-500 line-clamp-1">{{ article.description }}</p>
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
