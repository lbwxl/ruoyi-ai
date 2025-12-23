<script setup lang='ts'>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import NavSidebar from '../chat/layout/NavSidebar.vue'
import TopHeader from '../chat/layout/TopHeader.vue'
import Permission from '../chat/layout/Permission.vue'
import { useBasicLayout } from '@/hooks/useBasicLayout'
import { homeStore, useAuthStore, useChatStore } from '@/store'
import { aiFooter } from '@/views/mj'
import aiMobileMenu from '@/views/mj/aiMobileMenu.vue'
import {
  shouldSidebarCollapse,
  saveSidebarState,
  loadSidebarState,
} from '@/utils/sidebar'

const router = useRouter()
const chatStore = useChatStore()
const authStore = useAuthStore()

// Remove the problematic router.replace which was causing loops/errors
// router.replace({ name: 'Knowledge', params: { uuid: chatStore.active } })
homeStore.setMyData({ local: 'knowledge' })
const { isMobile } = useBasicLayout()

const sidebarCollapsed = ref(false)
const userPreference = ref<boolean | undefined>(undefined)

onMounted(() => {
  const savedState = loadSidebarState()
  if (savedState !== null) {
    userPreference.value = savedState
  }
  handleResize()
  window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

function handleResize() {
  sidebarCollapsed.value = shouldSidebarCollapse(window.innerWidth, userPreference.value)
}

function toggleSidebar() {
  const newState = !sidebarCollapsed.value
  sidebarCollapsed.value = newState
  userPreference.value = newState
  saveSidebarState(newState)
}

const needPermission = computed(() => !!authStore.session?.auth && !authStore.token)
</script>

<template>
  <div class="main-layout h-full w-full flex">
    <NavSidebar :collapsed="sidebarCollapsed" @toggle="toggleSidebar" />
    <div class="main-content flex-1 flex flex-col h-full overflow-hidden">
      <TopHeader />
      <div class="content-area flex-1 overflow-hidden" :class="[isMobile ? 'h55' : 'h-full']">
        <RouterView v-slot="{ Component, route }">
          <component :is="Component" :key="route.fullPath" />
        </RouterView>
      </div>
    </div>
    <Permission :visible="needPermission" />
  </div>
  <aiMobileMenu v-if="isMobile" />
  <aiFooter />
</template>

<style scoped>
.main-layout {
  background-color: var(--n-color);
}
.main-content {
  background-color: #f5f7fa;
}
:deep(.dark) .main-content {
  background-color: #18181c;
}
.h55 {
  height: calc(100% - 55px);
}
</style>
