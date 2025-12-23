<script setup lang="ts">
/**
 * 内容区容器组件
 * 实现首页内容和对话内容的条件渲染
 * Requirements: 1.2, 1.3, 1.4, 4.5, 10.1, 10.2, 10.3, 10.4, 10.5
 */
import { computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { homeStore, useChatStore } from '@/store'
import HomeContent from '@/views/chat/components/HomeContent.vue'
import ChatContent from '@/views/chat/index.vue'
import { chatSetting } from '@/api'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()

// 当前视图类型：home 或 chat
const currentView = computed(() => {
  return homeStore.myData.currentView || 'home'
})

// Check if the current route is related to Chat/Home logic
const isChatRoute = computed(() => {
  const chatRouteNames = ['ChatHome', 'Chat', 'Root', 'Home', 'ChatRoot', 'm', 'Model']
  return chatRouteNames.includes(route.name as string)
})

// 当前对话 UUID
const currentUuid = computed(() => {
  return route.params.uuid ? Number(route.params.uuid) : chatStore.active
})

// 监听路由变化，根据 uuid 参数决定显示视图
watch(
  () => route.params.uuid,
  (uuid) => {
    if (uuid) {
      homeStore.setMyData({ currentView: 'chat' })
    }
  },
  { immediate: true }
)

// 监听 chatStore.active 变化，同步视图状态
watch(
  () => chatStore.active,
  (active) => {
    if (active && homeStore.myData.currentView !== 'chat') {
      homeStore.setMyData({ currentView: 'chat' })
    }
  }
)

// 初始化时检查是否有活跃对话
onMounted(() => {
  const uuid = route.params.uuid
  if (uuid) {
    homeStore.setMyData({ currentView: 'chat' })
  } else if (!homeStore.myData.currentView) {
    homeStore.setMyData({ currentView: 'home' })
  }
})

/**
 * 处理搜索提交
 * 创建新对话并发送搜索内容作为第一条消息
 * Requirements: 4.5
 */
async function handleSearch(keyword: string) {
  if (!keyword.trim()) return

  try {
    // 创建新会话
    const localId = Date.now()
    chatStore.addHistory({ title: 'New Chat', uuid: localId, isEdit: false })
    await chatStore.setActive(localId)

    const cs = new chatSetting(localId)
    cs.save({ conversationId: undefined })

    // 切换到对话视图
    homeStore.setMyData({ currentView: 'chat' })

    // 跳转到新对话
    router.replace({ name: 'Chat', params: { uuid: localId } })

    // 延迟发送消息，等待对话组件加载完成
    setTimeout(() => {
      homeStore.setMyData({
        act: 'gpt.submit',
        actData: { prompt: keyword, uuid: localId },
      })
    }, 100)
  } catch (err) {
    console.error('创建对话失败:', err)
  }
}

/**
 * 处理快捷入口点击
 */
function handleQuickAction(action: string) {
  console.log('快捷入口点击:', action)
}

/**
 * 处理助手卡片点击
 * 创建新对话并切换到该助手
 */
function handleAssistantClick(assistantId: string) {
  console.log('助手点击:', assistantId)
}
</script>

<template>
  <div class="content-area h-full overflow-hidden">
    <template v-if="isChatRoute">
      <!-- 首页内容 -->
      <HomeContent
        v-if="currentView === 'home'"
        @search="handleSearch"
        @quick-action="handleQuickAction"
        @assistant-click="handleAssistantClick"
      />

      <!-- 对话内容 -->
      <!--
        集成现有对话组件，保持以下功能：
        - 消息列表显示（Requirements: 10.1）
        - 输入框和发送按钮（Requirements: 10.2, 10.3）
        - 加载状态和停止按钮（Requirements: 10.4）
        - 消息删除功能（Requirements: 10.5）
      -->
      <div v-else class="chat-view h-full">
        <ChatContent :key="currentUuid" />
      </div>
    </template>

    <!-- 其他路由视图 -->
    <RouterView v-else />
  </div>
</template>

<style scoped>
.content-area {
  background-color: #f5f7fa;
}

.chat-view {
  background-color: #fff;
}

html.dark .content-area {
  background-color: #18181c;
}

html.dark .chat-view {
  background-color: #18181c;
}
</style>
