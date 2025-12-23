<script setup lang="ts">
import { ref, computed, h } from 'vue'
import { useRouter } from 'vue-router'
import { NBadge, NAvatar, NDropdown } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { useAuthStore } from '@/store'
import { getToken } from '@/store/modules/auth/helper'

const router = useRouter()
const authStore = useAuthStore()

// 通知数量（模拟数据）
const notificationCount = ref(3)

// 用户头像
const userAvatar = computed(() => {
  return authStore.session?.user?.avatar || ''
})

// 用户名
const userName = computed(() => {
  return authStore.session?.user?.nickName || '用户'
})

// 是否已登录
const isLoggedIn = computed(() => {
  return !!getToken()
})

// 渲染下拉菜单图标
function renderMenuIcon(icon: string) {
  return () => h(SvgIcon, { icon, class: 'text-base' })
}

// 用户下拉菜单选项
const userMenuOptions = computed(() => [
  {
    label: '个人中心',
    key: 'profile',
    icon: renderMenuIcon('ri:user-line'),
  },
  {
    label: '账号设置',
    key: 'settings',
    icon: renderMenuIcon('ri:settings-3-line'),
  },
  {
    type: 'divider',
    key: 'd1',
  },
  {
    label: '退出登录',
    key: 'logout',
    icon: renderMenuIcon('ri:logout-box-r-line'),
  },
])

// 处理用户菜单点击
function handleUserMenuSelect(key: string) {
  switch (key) {
    case 'profile':
      router.push('/user/profile')
      break
    case 'settings':
      router.push('/user/settings')
      break
    case 'logout':
      authStore.removeToken()
      router.push('/login')
      break
  }
}

// 跳转到定时任务页面
function handleScheduleTask() {
  router.push('/schedule')
}

// 下载客户端
function handleDownloadClient() {
  window.open('https://example.com/download', '_blank')
}

// 打开通知面板
function handleNotification() {
  // 通知面板功能预留
}
</script>

<template>
  <header class="top-header h-14 flex items-center justify-between px-4 border-b border-gray-200/60 dark:border-gray-800 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm sticky top-0 z-20 shadow-sm transition-all duration-300">
    <!-- 左侧区域（可扩展） -->
    <div class="header-left flex items-center">
      <!-- 预留位置 -->
    </div>

    <!-- 右侧功能区 -->
    <div class="header-right flex items-center gap-3">
      <!-- 下载客户端按钮 -->
      <button
        class="header-action-btn flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
        @click="handleDownloadClient"
      >
        <SvgIcon icon="ri:download-cloud-2-line" class="text-base" />
        <span class="text-xs font-medium">下载客户端</span>
      </button>

      <!-- 定时任务按钮 -->
      <button
        class="header-action-btn flex items-center gap-1.5 px-3 py-1.5 rounded-md transition-all hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
        @click="handleScheduleTask"
      >
        <SvgIcon icon="ri:calendar-todo-line" class="text-base" />
        <span class="text-xs font-medium">定时任务</span>
      </button>

      <div class="h-4 w-px bg-gray-200 dark:bg-gray-700 mx-1"></div>

      <!-- 通知图标 -->
      <div class="notification-wrapper">
        <NBadge :value="notificationCount" :max="99" :offset="[-4, 4]">
          <button
            class="icon-btn w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300 hover:text-blue-600"
            @click="handleNotification"
          >
            <SvgIcon icon="ri:notification-3-line" class="text-lg" />
          </button>
        </NBadge>
      </div>

      <!-- 用户头像 -->
      <NDropdown
        trigger="click"
        :options="userMenuOptions"
        placement="bottom-end"
        @select="handleUserMenuSelect"
      >
        <div class="user-avatar-wrapper cursor-pointer flex items-center ml-2 pl-2 border-l border-transparent">
          <NAvatar
            v-if="userAvatar"
            round
            :size="32"
            :src="userAvatar"
            class="avatar-hover ring-2 ring-gray-100 dark:ring-gray-700"
          />
          <NAvatar
            v-else
            round
            :size="32"
            class="avatar-default avatar-hover ring-2 ring-white dark:ring-gray-700 font-bold bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md"
          >
            {{ userName.charAt(0) }}
          </NAvatar>
        </div>
      </NDropdown>
    </div>
  </header>
</template>

<style scoped>
.top-header {
  /* background-color: rgba(255, 255, 255, 0.9); */
}

.header-action-btn {
  /* color: #4b5563; */
  background: transparent;
  border: none;
  cursor: pointer;
}

.icon-btn {
  background: transparent;
  border: none;
  cursor: pointer;
}

.avatar-hover {
  transition: transform 0.2s ease;
}

.user-avatar-wrapper:hover .avatar-hover {
  transform: scale(1.05);
}
</style>
