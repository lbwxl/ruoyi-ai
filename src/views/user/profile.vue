<script setup lang="ts">
import { ref, computed } from 'vue'
import { NCard, NAvatar, NTabs, NTabPane, NList, NListItem, NTag, NButton, NGrid, NGi, NStatistic } from 'naive-ui'
import { useUserStore } from '@/store'
import { SvgIcon } from '@/components/common'

const userStore = useUserStore()
const userInfo = computed(() => userStore.userInfo)

const activities = ref([
  { id: 1, type: 'create', content: '创建了知识库 "产品规划"', time: '2小时前' },
  { id: 2, type: 'edit', content: '更新了文档 "2024年Q1总结"', time: '5小时前' },
  { id: 3, type: 'share', content: '分享了对话 "代码优化建议"', time: '昨天' },
  { id: 4, type: 'login', content: '登录了系统', time: '昨天' },
])

const stats = ref([
  { label: '对话次数', value: 128 },
  { label: '创建文档', value: 45 },
  { label: '知识库', value: 3 },
  { label: '收藏内容', value: 24 },
])
</script>

<template>
  <div class="p-6 max-w-5xl mx-auto">
    <!-- 个人信息卡片 -->
    <div class="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 mb-6 flex flex-col md:flex-row items-center gap-8">
      <div class="relative group">
        <NAvatar
          round
          :size="100"
          :src="userInfo.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'"
          class="border-4 border-white dark:border-neutral-700 shadow-md"
        />
        <div class="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full shadow-sm cursor-pointer hover:bg-primary-hover transition-colors">
          <SvgIcon icon="ri:camera-line" class="text-lg" />
        </div>
      </div>
      
      <div class="flex-1 text-center md:text-left">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ userInfo.nickName || 'Admin' }}</h1>
        <p class="text-gray-500 dark:text-gray-400 mb-4">{{ userInfo.description || '全栈开发工程师 / AI 爱好者' }}</p>
        <div class="flex flex-wrap justify-center md:justify-start gap-2">
          <NTag type="success" size="small" round>
            <template #icon><SvgIcon icon="ri:vip-crown-line" /></template>
            专业版用户
          </NTag>
          <NTag type="info" size="small" round>
            <template #icon><SvgIcon icon="ri:map-pin-line" /></template>
            北京
          </NTag>
          <NTag size="small" round>
            <template #icon><SvgIcon icon="ri:building-line" /></template>
            研发部
          </NTag>
        </div>
      </div>
      
      <div class="flex gap-3">
        <NButton type="primary" ghost>
          <template #icon><SvgIcon icon="ri:edit-line" /></template>
          编辑资料
        </NButton>
        <NButton>
          <template #icon><SvgIcon icon="ri:share-forward-line" /></template>
          分享主页
        </NButton>
      </div>
    </div>

    <NGrid :x-gap="24" :y-gap="24" cols="1 m:3" responsive="screen">
      <!-- 左侧统计与动态 -->
      <NGi span="2">
        <div class="space-y-6">
          <!-- 数据统计 -->
          <div class="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
              <SvgIcon icon="ri:bar-chart-box-line" class="text-primary" />
              数据概览
            </h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div v-for="stat in stats" :key="stat.label" class="text-center p-4 bg-gray-50 dark:bg-neutral-900 rounded-xl">
                <div class="text-2xl font-bold text-gray-900 dark:text-white mb-1">{{ stat.value }}</div>
                <div class="text-xs text-gray-500">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- 最近动态 -->
          <div class="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 class="text-lg font-bold mb-4 flex items-center gap-2">
              <SvgIcon icon="ri:time-line" class="text-primary" />
              最近动态
            </h3>
            <NList>
              <NListItem v-for="activity in activities" :key="activity.id">
                <div class="flex items-start gap-3">
                  <div class="mt-1 bg-gray-100 dark:bg-neutral-700 p-1.5 rounded-full text-gray-500">
                    <SvgIcon v-if="activity.type === 'create'" icon="ri:add-line" />
                    <SvgIcon v-else-if="activity.type === 'edit'" icon="ri:edit-line" />
                    <SvgIcon v-else-if="activity.type === 'share'" icon="ri:share-line" />
                    <SvgIcon v-else icon="ri:user-line" />
                  </div>
                  <div>
                    <div class="text-gray-800 dark:text-gray-200">{{ activity.content }}</div>
                    <div class="text-xs text-gray-400 mt-1">{{ activity.time }}</div>
                  </div>
                </div>
              </NListItem>
            </NList>
          </div>
        </div>
      </NGi>

      <!-- 右侧侧边栏 -->
      <NGi>
        <div class="space-y-6">
          <!-- 会员权益 -->
          <div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h3 class="text-lg font-bold">专业版会员</h3>
                <p class="text-white/80 text-sm mt-1">有效期至 2025-12-31</p>
              </div>
              <SvgIcon icon="ri:vip-diamond-line" class="text-3xl text-white/50" />
            </div>
            <div class="space-y-2 mb-6">
              <div class="flex items-center gap-2 text-sm text-white/90">
                <SvgIcon icon="ri:check-line" /> 无限次对话
              </div>
              <div class="flex items-center gap-2 text-sm text-white/90">
                <SvgIcon icon="ri:check-line" /> 高级模型使用权
              </div>
              <div class="flex items-center gap-2 text-sm text-white/90">
                <SvgIcon icon="ri:check-line" /> 专属客服支持
              </div>
            </div>
            <NButton block class="!bg-white !text-indigo-600 !border-none font-bold">
              立即续费
            </NButton>
          </div>

          <!-- 快捷入口 -->
          <div class="bg-white dark:bg-neutral-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 class="text-lg font-bold mb-4">快捷操作</h3>
            <div class="space-y-3">
              <NButton block ghost>修改密码</NButton>
              <NButton block ghost>绑定邮箱</NButton>
              <NButton block ghost>API Key 管理</NButton>
            </div>
          </div>
        </div>
      </NGi>
    </NGrid>
  </div>
</template>
