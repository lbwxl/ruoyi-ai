<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { NLayout, NLayoutContent, NLayoutSider } from 'naive-ui'
import NavSidebar from './NavSidebar.vue'
import TopHeader from './TopHeader.vue'
import ContentArea from './ContentArea.vue'
import Permission from './Permission.vue'
import { useBasicLayout } from '@/hooks/useBasicLayout'
import { useAppStore, useAuthStore, homeStore } from '@/store'
import {
  shouldSidebarCollapse,
  saveSidebarState,
  loadSidebarState,
  getSidebarWidth,
  RESPONSIVE_BREAKPOINT,
} from '@/utils/sidebar'

const appStore = useAppStore()
const authStore = useAuthStore()
const { isMobile } = useBasicLayout()

// 侧边栏展开/收起状态
const sidebarCollapsed = ref(false)

// 用户偏好设置
const userPreference = ref<boolean | undefined>(undefined)

// 从本地存储恢复侧边栏状态
onMounted(() => {
  const savedState = loadSidebarState()
  if (savedState !== null) {
    userPreference.value = savedState
  }

  // 初始化时检查窗口宽度
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

// 响应式处理：根据窗口宽度和用户偏好计算侧边栏状态
function handleResize() {
  sidebarCollapsed.value = shouldSidebarCollapse(window.innerWidth, userPreference.value)
}

// 切换侧边栏状态
function toggleSidebar() {
  const newState = !sidebarCollapsed.value
  sidebarCollapsed.value = newState
  userPreference.value = newState
  // 保存状态到本地存储
  saveSidebarState(newState)
}

// 监听侧边栏状态变化，保存到本地存储（仅在用户主动操作时）
watch(sidebarCollapsed, (newVal) => {
  // 只有当窗口宽度大于等于断点时才保存用户偏好
  if (window.innerWidth >= RESPONSIVE_BREAKPOINT) {
    userPreference.value = newVal
    saveSidebarState(newVal)
  }
})

// 权限检查
const needPermission = computed(() => {
  return !!authStore.session?.auth && !authStore.token
})

// 侧边栏宽度
const sidebarWidth = computed(() => {
  return getSidebarWidth(sidebarCollapsed.value)
})

// 设置首页状态
homeStore.setMyData({ local: 'Chat' })
</script>

<template>
  <div class="main-layout h-full w-full flex">
    <!-- 左侧导航栏 -->
    <NavSidebar
      :collapsed="sidebarCollapsed"
      @toggle="toggleSidebar"
    />

    <!-- 右侧内容区 -->
    <div class="main-content flex-1 flex flex-col h-full overflow-hidden">
      <!-- 顶部导航栏 -->
      <TopHeader />

      <!-- 内容区域 -->
      <ContentArea class="flex-1 overflow-hidden" />
    </div>

    <!-- 权限弹窗 -->
    <Permission :visible="needPermission" />
  </div>
</template>

<style scoped>
.main-layout {
  background-color: var(--n-color);
}

.main-content {
  background-color: #f5f7fa;
  margin-left: 0;
}

:deep(.dark) .main-content {
  background-color: #18181c;
}
</style>
