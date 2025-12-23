<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import HomeSidebar from './components/HomeSidebar.vue'
import HomeHeader from './components/HomeHeader.vue'
import HeroBanner from './components/HeroBanner.vue'
import QuickAccess from './components/QuickAccess.vue'
import RecommendedSection from './components/RecommendedSection.vue'
import KnowledgeBaseSection from './components/KnowledgeBaseSection.vue'
import RecentEdits from './components/RecentEdits.vue'
import OfficeAssistant from './components/OfficeAssistant.vue'

const router = useRouter()
const userStore = useUserStore()

const sidebarCollapsed = ref(false)

const userName = computed(() => {
  return userStore.userInfo?.nickName || userStore.userInfo?.userName || '用户'
})

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function handleSearch(keyword: string) {
  if (keyword.trim()) {
    router.push({ path: '/chat', query: { q: keyword } })
  }
}

function handleMenuClick(menuKey: string) {
  const routeMap: Record<string, string> = {
    '首页': '/home',
    '最近': '/chat',
    '知识库': '/knowledge',
    '回收站': '/knowledge/trash',
  }
  const path = routeMap[menuKey]
  if (path) {
    router.push(path)
  }
}
</script>

<template>
  <div class="home-container">
    <HomeSidebar
      :collapsed="sidebarCollapsed"
      active-item="首页"
      @toggle="toggleSidebar"
      @menu-click="handleMenuClick"
    />
    <div class="home-main">
      <HomeHeader />
      <main class="home-content">
        <div class="content-wrapper">
          <HeroBanner :user-name="userName" @search="handleSearch" />
          <QuickAccess />
          <RecommendedSection />
          <KnowledgeBaseSection />
          <RecentEdits />
          <OfficeAssistant />
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.home-container {
  display: flex;
  height: 100vh;
  background-color: #fff;
  overflow: hidden;
}

.home-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.home-content {
  flex: 1;
  overflow-y: auto;
  background-color: #f9fafb;
}

.content-wrapper {
  max-width: 1280px;
  margin: 0 auto;
  padding: 24px;
}

html.dark .home-container {
  background-color: #18181c;
}

html.dark .home-content {
  background-color: #101014;
}
</style>
