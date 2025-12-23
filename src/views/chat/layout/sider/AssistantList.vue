<script setup lang="ts">
import { ref, onMounted, h } from 'vue'
import { NIcon, NDropdown, NEmpty, NButton, useMessage, NPopover } from 'naive-ui'
import {
  AddOutline,
  EllipsisVerticalOutline,
  TrashOutline,
  ChatbubbleOutline,
} from '@vicons/ionicons5'
import { SvgIcon } from '@/components/common'
import { mockAssistants } from '@/mock/assistant'

interface Assistant {
  id: number
  name: string
  avatar?: string
  description?: string
}

interface Props {
  collapsed?: boolean
}

interface Emits {
  (e: 'select', assistant: Assistant): void
  (e: 'add'): void
}

const props = withDefaults(defineProps<Props>(), {
  collapsed: false,
})

const emit = defineEmits<Emits>()
const message = useMessage()

// 使用 Mock 数据
const assistants = ref<Assistant[]>(mockAssistants)

const activeAssistantId = ref<number | null>(1)
const showContextMenu = ref(false)
const contextMenuX = ref(0)
const contextMenuY = ref(0)
const contextMenuAssistant = ref<Assistant | null>(null)

const contextMenuOptions = [
  {
    label: '开始对话',
    key: 'chat',
    icon: () => h(NIcon, { component: ChatbubbleOutline }),
  },
  {
    label: '移除助手',
    key: 'remove',
    icon: () => h(NIcon, { component: TrashOutline }),
  },
]

function handleAssistantClick(assistant: Assistant) {
  activeAssistantId.value = assistant.id
  emit('select', assistant)
}

function handleContextMenu(e: MouseEvent, assistant: Assistant) {
  e.preventDefault()
  contextMenuX.value = e.clientX
  contextMenuY.value = e.clientY
  contextMenuAssistant.value = assistant
  showContextMenu.value = true
}

function handleContextMenuSelect(key: string) {
  showContextMenu.value = false
  if (!contextMenuAssistant.value) return

  if (key === 'chat') {
    handleAssistantClick(contextMenuAssistant.value)
  } else if (key === 'remove') {
    handleRemoveAssistant(contextMenuAssistant.value)
  }
}

function handleRemoveAssistant(assistant: Assistant) {
  const index = assistants.value.findIndex(a => a.id === assistant.id)
  if (index > -1) {
    assistants.value.splice(index, 1)
    message.success(`已移除 ${assistant.name}`)
    if (activeAssistantId.value === assistant.id) {
      activeAssistantId.value = assistants.value[0]?.id || null
    }
  }
}

function handleAddAssistant() {
  emit('add')
}

function handleClickOutside() {
  showContextMenu.value = false
}
</script>

<template>
  <div class="space-y-1">
    <div 
      v-for="assistant in assistants" 
      :key="assistant.id"
      class="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors group relative"
      :class="activeAssistantId === assistant.id ? 'bg-primary/10 text-primary' : 'hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-600 dark:text-gray-300'"
      @click="handleAssistantClick(assistant)"
      @contextmenu="(e) => handleContextMenu(e, assistant)"
    >
      <!-- 图标 -->
      <div class="shrink-0 flex items-center justify-center w-5 h-5">
        <SvgIcon 
          v-if="assistant.avatar" 
          :icon="assistant.avatar" 
          class="text-xl" 
        />
        <div 
          v-else 
          class="w-5 h-5 rounded bg-primary/20 text-primary text-xs flex items-center justify-center"
        >
          {{ assistant.name[0] }}
        </div>
      </div>
      
      <!-- 名称 -->
      <span v-if="!collapsed" class="truncate text-sm font-medium flex-1">
        {{ assistant.name }}
      </span>
      
      <!-- 更多操作按钮 (悬浮显示) -->
      <div 
        v-if="!collapsed"
        class="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-gray-200 dark:hover:bg-neutral-700"
        @click.stop="(e) => handleContextMenu(e, assistant)"
      >
        <NIcon size="14"><EllipsisVerticalOutline /></NIcon>
      </div>

      <!-- 收起时的 Tooltip -->
      <NPopover v-if="collapsed" trigger="hover" placement="right">
        <template #trigger>
          <div class="absolute inset-0"></div>
        </template>
        {{ assistant.name }}
      </NPopover>
    </div>

    <!-- 添加更多助手按钮 -->
    <div 
      class="flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer text-gray-400 hover:text-primary hover:bg-gray-50 dark:hover:bg-neutral-800 transition-colors mt-2"
      @click="handleAddAssistant"
    >
      <div class="shrink-0 flex items-center justify-center w-5 h-5 border border-dashed border-current rounded">
        <NIcon size="14"><AddOutline /></NIcon>
      </div>
      <span v-if="!collapsed" class="truncate text-sm">更多助手</span>
    </div>

    <!-- 上下文菜单 -->
    <NDropdown
      placement="bottom-start"
      trigger="manual"
      :x="contextMenuX"
      :y="contextMenuY"
      :options="contextMenuOptions"
      :show="showContextMenu"
      :on-clickoutside="handleClickOutside"
      @select="handleContextMenuSelect"
    />
  </div>
</template>

<style scoped>
.text-primary {
  color: var(--n-color-primary);
}
.bg-primary\/10 {
  background-color: rgba(var(--n-color-primary-rgb), 0.1);
}
.bg-primary\/20 {
  background-color: rgba(var(--n-color-primary-rgb), 0.2);
}
</style>

