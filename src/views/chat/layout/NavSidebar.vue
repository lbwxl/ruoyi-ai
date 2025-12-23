<script setup lang="ts">
import { computed, ref, h } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { NButton, NScrollbar, NIcon, NPopover, useMessage } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { useChatStore, homeStore } from '@/store'
import { t } from '@/locales'
import { AddOutline, ChevronBackOutline, ChevronForwardOutline } from '@vicons/ionicons5'
import AssistantList from './sider/AssistantList.vue'
import SearchBox from './sider/SearchBox.vue'
import { mockAssistants } from '@/mock/assistant'

interface Props {
  collapsed: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'toggle'): void
}>()

const router = useRouter()
const route = useRoute()
const chatStore = useChatStore()

// 导航菜单配置 - 使用 Iconify 图标
const menuItems = [
  { key: 'home', label: '首页', icon: 'ri:home-4-line', route: '/chat', pathMatch: ['/chat'] },
  { key: 'assistant', label: '智能助手', icon: 'ri:robot-line', route: '/chat', pathMatch: [] },
  { key: 'knowledge', label: '知识库', icon: 'ri:book-2-line', route: '/knowledge', pathMatch: ['/knowledge'] },
  { key: 'graph', label: '知识图谱', icon: 'ri:mind-map', route: '/knowledge-graph', pathMatch: ['/knowledge-graph'] },
  { key: 'favorites', label: '我的收藏', icon: 'ri:star-line', route: '/favorites', pathMatch: ['/favorites'] },
  { key: 'recent', label: '最近文件', icon: 'ri:time-line', route: '/recent', pathMatch: ['/recent'] },
  { key: 'office', label: '办公助手', icon: 'ri:briefcase-line', route: '/office', pathMatch: ['/office'] },
  { key: 'schedule', label: '定时任务', icon: 'ri:calendar-todo-line', route: '/schedule', pathMatch: ['/schedule'] },
  { key: 'material', label: '素材库', icon: 'ri:folder-image-line', route: '/draw', pathMatch: ['/draw', '/video', '/music', '/ppt'] },
  { key: 'trash', label: '回收站', icon: 'ri:delete-bin-line', route: '/trash', pathMatch: ['/trash'] },
]

// 活跃菜单计算
const activeMenu = computed(() => {
  const currentPath = route.path
  // 特殊处理首页路由
  if (currentPath === '/chat' && !homeStore.myData.currentView || homeStore.myData.currentView === 'home') {
    return 'home'
  }
  
  for (const item of menuItems) {
    if (item.pathMatch.length > 0) {
      for (const path of item.pathMatch) {
        if (currentPath.startsWith(path)) {
          return item.key
        }
      }
    }
  }
  return ''
})

// 处理菜单点击
function handleMenuClick(item: typeof menuItems[0]) {
  if (item.key === 'home') {
    homeStore.setMyData({ currentView: 'home' })
    router.push('/chat')
  } else if (item.key === 'assistant') {
    homeStore.setMyData({ currentView: 'chat' })
    router.push('/chat')
  } else if (item.route) {
    router.push(item.route)
  } else {
    // 暂未实现的功能
    console.log('Feature not implemented:', item.label)
  }
}

// 新建对话
async function handleNewChat() {
  try {
    const targetId = Date.now()
    chatStore.addHistory({ title: 'New Chat', uuid: targetId, isEdit: false })
    await chatStore.setActive(targetId)
    homeStore.setMyData({ currentView: 'chat' })
    if (route.name !== 'Chat') {
      router.push({ name: 'Chat', params: { uuid: targetId } })
    }
  } catch (error) {
    console.error(error)
  }
}

function handleToggle() {
  emit('toggle')
}
</script>

<template>
  <div 
    class="flex flex-col h-full bg-white dark:bg-neutral-900 border-r dark:border-neutral-800 transition-all duration-300"
    :class="collapsed ? 'w-16' : 'w-64'"
  >
    <!-- Logo 区域 -->
    <div class="h-14 flex items-center justify-center border-b dark:border-neutral-800 shrink-0 relative">
      <div v-if="!collapsed" class="flex items-center gap-2 font-bold text-lg text-primary">
        <img src="/favicon.svg" class="w-8 h-8" alt="Logo" />
        <span class="truncate">小豆同学</span>
      </div>
      <img v-else src="/favicon.svg" class="w-8 h-8" alt="Logo" />
      
      <!-- 展开/收起按钮 -->
      <div 
        class="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white dark:bg-neutral-800 border rounded-full flex items-center justify-center cursor-pointer hover:text-primary shadow-sm z-10"
        @click="handleToggle"
      >
        <NIcon size="14">
          <component :is="collapsed ? ChevronForwardOutline : ChevronBackOutline" />
        </NIcon>
      </div>
    </div>

    <!-- 新建对话按钮 -->
    <div class="p-4 shrink-0">
      <NButton 
        block 
        :type="collapsed ? 'default' : 'primary'" 
        class="shadow-sm"
        :class="collapsed ? 'px-0' : ''"
        @click="handleNewChat"
      >
        <template #icon>
          <NIcon><AddOutline /></NIcon>
        </template>
        <span v-if="!collapsed">新建对话</span>
      </NButton>
    </div>

    <!-- 滚动区域 -->
    <NScrollbar class="flex-1">
      <div class="px-2 space-y-1">
        <!-- 主菜单 -->
        <div 
          v-for="item in menuItems" 
          :key="item.key"
          class="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors group relative"
          :class="activeMenu === item.key ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-600 dark:text-gray-300'"
          @click="handleMenuClick(item)"
        >
          <SvgIcon :icon="item.icon" class="text-xl shrink-0" />
          
          <span v-if="!collapsed" class="truncate text-sm font-medium">{{ item.label }}</span>
          
          <!-- 收起时的 Tooltip -->
          <NPopover v-if="collapsed" trigger="hover" placement="right">
            <template #trigger>
              <div class="absolute inset-0"></div>
            </template>
            {{ item.label }}
          </NPopover>
        </div>

        <!-- 分割线 -->
        <div class="my-4 border-t dark:border-neutral-800 mx-2"></div>

        <!-- 助手列表 -->
        <div v-if="!collapsed" class="px-2 text-xs text-gray-400 mb-2">常用助手</div>
        <AssistantList :collapsed="collapsed" />
      </div>
    </NScrollbar>

    <!-- 底部用户信息/设置 (可选) -->
    <div class="p-4 border-t dark:border-neutral-800 shrink-0">
      <!-- 预留区域 -->
    </div>
  </div>
</template>

<style scoped>
.text-primary {
  color: var(--n-color-primary);
}
.bg-primary\/10 {
  background-color: rgba(var(--n-color-primary-rgb), 0.1);
}
</style>
