<script setup lang="ts">
import { ref } from 'vue'
import { NIcon, NBadge, NAvatar, NDropdown } from 'naive-ui'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import {
  DownloadOutline,
  CalendarOutline,
  NotificationsOutline,
  PersonOutline,
  LogOutOutline,
  SettingsOutline,
} from '@vicons/ionicons5'

const router = useRouter()
const userStore = useUserStore()

const notificationCount = ref(1)

const userMenuOptions = [
  { label: '个人设置', key: 'settings', icon: SettingsOutline },
  { label: '退出登录', key: 'logout', icon: LogOutOutline },
]

function handleUserMenuSelect(key: string) {
  if (key === 'logout') {
    userStore.userLogOut()
    router.push('/login')
  } else if (key === 'settings') {
    router.push('/settings')
  }
}

function renderIcon(icon: any) {
  return () => h(NIcon, { component: icon })
}

const dropdownOptions = userMenuOptions.map(item => ({
  label: item.label,
  key: item.key,
  icon: renderIcon(item.icon),
}))

import { h } from 'vue'
</script>

<template>
  <header class="home-header">
    <div class="header-left">
      <div class="header-icons">
        <div class="icon-box blue">
          <span>K</span>
        </div>
        <div class="icon-box green">
          <span>A</span>
        </div>
      </div>
    </div>

    <div class="header-right">
      <button class="header-action">
        <NIcon :component="DownloadOutline" size="16" />
        <span>下载客户端</span>
      </button>

      <button class="header-action">
        <NIcon :component="CalendarOutline" size="16" />
        <span>空间任务</span>
      </button>

      <div class="notification-wrapper">
        <NBadge :value="notificationCount" :max="99">
          <button class="icon-button">
            <NIcon :component="NotificationsOutline" size="20" />
          </button>
        </NBadge>
      </div>

      <NDropdown
        :options="dropdownOptions"
        trigger="click"
        @select="handleUserMenuSelect"
      >
        <NAvatar
          round
          size="small"
          class="user-avatar"
          :src="userStore.userInfo?.avatar"
        >
          <template #fallback>
            <NIcon :component="PersonOutline" />
          </template>
        </NAvatar>
      </NDropdown>
    </div>
  </header>
</template>

<style scoped>
.home-header {
  height: 56px;
  background-color: #fff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-icons {
  display: flex;
  align-items: center;
  gap: 8px;
}

.icon-box {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
}

.icon-box.blue {
  background-color: #dbeafe;
  color: #2563eb;
}

.icon-box.green {
  background-color: #d1fae5;
  color: #059669;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-action {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border: none;
  background: transparent;
  color: #374151;
  font-size: 14px;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.15s ease;
}

.header-action:hover {
  background-color: #f3f4f6;
  color: #111827;
}

.notification-wrapper {
  position: relative;
}

.icon-button {
  width: 36px;
  height: 36px;
  border: none;
  background: transparent;
  color: #374151;
  cursor: pointer;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;
}

.icon-button:hover {
  background-color: #f3f4f6;
}

.user-avatar {
  cursor: pointer;
}

html.dark .home-header {
  background-color: #18181c;
  border-color: #2d2d30;
}

html.dark .header-action {
  color: #9ca3af;
}

html.dark .header-action:hover {
  background-color: #27272a;
  color: #e5e7eb;
}

html.dark .icon-button {
  color: #9ca3af;
}

html.dark .icon-button:hover {
  background-color: #27272a;
}
</style>
