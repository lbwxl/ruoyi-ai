<script setup lang="ts">
/**
 * 欢迎横幅组件
 * 实现用户问候语、搜索框、快捷标签、装饰图
 * Requirements: 4.1, 4.2, 4.3, 4.4, 4.5
 */
import { ref } from 'vue'
import { NInput, NButton, NIcon, NSpace, NTag } from 'naive-ui'
import {
  SearchOutline,
} from '@vicons/ionicons5'
import { SvgIcon } from '@/components/common'

interface Props {
  userName?: string
}

interface Emits {
  (e: 'search', keyword: string): void
  (e: 'tag-click', tag: string): void
}

const props = withDefaults(defineProps<Props>(), {
  userName: '用户',
})

const emit = defineEmits<Emits>()

const searchKeyword = ref('')

function handleSearch() {
  const keyword = searchKeyword.value.trim()
  if (keyword) {
    emit('search', keyword)
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    handleSearch()
  }
}

function handleTagClick(tag: string) {
  emit('tag-click', tag)
}
</script>

<template>
  <div class="hero-banner relative rounded-2xl p-8 mb-10 overflow-hidden shadow-lg transition-all duration-300 hover:shadow-xl group">
    <!-- 背景图片 -->
    <div class="absolute inset-0 z-0">
      <img 
        src="https://lanhu-oss-proxy.lanhuapp.com/SketchPngea21c456fee1f77d2b7c67090566e78c7fa2dab9cb59daa5f41fdad9377b0c39" 
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        alt="Banner Background"
      />
      <!-- 遮罩层，确保文字可读 -->
      <div class="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/60 mix-blend-multiply"></div>
    </div>

    <!-- 装饰元素 (保留但微调) -->
    <div class="absolute top-0 right-0 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none mix-blend-overlay"></div>
    <div class="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3 pointer-events-none mix-blend-overlay"></div>

    <!-- 主内容区 -->
    <div class="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
      <!-- 用户问候语 -->
      <h1 class="text-3xl font-bold text-white mb-2 tracking-tight">
        你好，{{ userName }}
      </h1>
      <p class="text-base text-blue-100 mb-8 font-medium">
        准备好开始高效的一天了吗？
      </p>

      <!-- 搜索框和搜索按钮 -->
      <div class="w-full max-w-2xl relative group">
        <div class="relative flex shadow-lg rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300">
          <NInput
            v-model:value="searchKeyword"
            placeholder="搜索知识库、文档或提问..."
            size="large"
            :bordered="false"
            class="flex-1 !bg-transparent text-base py-1 pl-6 text-white placeholder-blue-200 focus:placeholder-blue-300/50"
            placeholder-style="color: rgba(219, 234, 254, 0.7);"
            @keydown="handleKeydown"
          >
          </NInput>
          <div class="pr-1.5 py-1.5">
            <NButton
              type="primary"
              size="large"
              round
              class="px-6 h-full font-medium text-sm bg-white text-blue-600 hover:bg-blue-50 border-none shadow-sm"
              @click="handleSearch"
            >
              <template #icon>
                <NIcon :component="SearchOutline" />
              </template>
              搜索
            </NButton>
          </div>
        </div>
      </div>
      
    </div>
  </div>
</template>

<style scoped>
.hero-banner {
  /* background-image: linear-gradient(135deg, #667eea 0%, #764ba2 100%); */
}

:deep(.n-input .n-input__input-el) {
  color: white !important;
}

:deep(.n-input .n-input__placeholder) {
  color: rgba(255, 255, 255, 0.6) !important;
}
</style>
