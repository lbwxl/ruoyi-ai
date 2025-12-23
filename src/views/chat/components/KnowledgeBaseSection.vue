<script setup lang="ts">
/**
 * 资料库组件
 * 展示知识库文章列表
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { NIcon, NTag, NAvatar } from 'naive-ui'
import { SvgIcon } from '@/components/common'

interface Article {
  id: string
  title: string
  summary: string
  author: string
  avatar: string
  date: string
  reads: number
  comments: number
  tag: string
  tagType: 'success' | 'info' | 'warning'
  cover?: string
}

const emit = defineEmits<{
  (e: 'item-click', id: string): void
}>()
const router = useRouter()

const articles = ref<Article[]>([
  {
    id: '1',
    title: '专线行动大会',
    summary: '“从根本上消除事故隐患，从根本上解决问题”。深入学习贯彻习近平总书记关于安全生产重要论述，落实党中央、国务院决策部署...',
    author: '凯文',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin',
    date: '10天前',
    reads: 403,
    comments: 11,
    tag: '置顶',
    tagType: 'success',
    cover: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=200&fit=crop'
  },
  {
    id: '2',
    title: '高效办公',
    summary: '提升办公效率的10个小技巧：1.桌面分区摆放办公设备；2.个个小技巧；3.桌面分区收纳办公效率的这10个小技巧；4.桌面分区收纳提升办公效率的...',
    author: '海山',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
    date: '20天前',
    reads: 101,
    comments: 10,
    tag: '热点',
    tagType: 'warning'
  },
  {
    id: '3',
    title: '多维信息精神融合感受',
    summary: '提升办公效率的这10个小技巧：1.桌面分区摆放办公设备；2.个个小技巧；3.桌面分区收纳办公效率的这10个小技巧；4.桌面分区收纳提升办公效率的...',
    author: '张亮一',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    date: '4天前',
    reads: 35,
    comments: 0,
    tag: '推荐',
    tagType: 'info'
  },
   {
    id: '4',
    title: '多维信息精神融合感受',
    summary: '提升办公效率的这10个小技巧：1.桌面分区摆放办公设备；2.个个小技巧；3.桌面分区收纳办公效率的这10个小技巧；4.桌面分区收纳提升办公效率的...',
    author: '张亮一',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
    date: '4天前',
    reads: 35,
    comments: 0,
    tag: '推荐',
    tagType: 'info'
  }
])

function handleViewMore() {
  router.push('/knowledge')
}
</script>

<template>
  <div class="mb-10">
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-lg font-bold flex items-center gap-2 text-gray-800 dark:text-gray-100">
        <SvgIcon icon="ri:book-read-fill" class="text-emerald-500 text-xl" />
        知识库
      </h2>
      <a href="#" class="text-xs text-gray-400 hover:text-blue-600 transition-colors flex items-center" @click.prevent="handleViewMore">
        查看更多
        <SvgIcon icon="ri:arrow-right-s-line" class="ml-1" />
      </a>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div 
        v-for="item in articles" 
        :key="item.id" 
        class="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300 cursor-pointer flex gap-4 group"
        @click="emit('item-click', item.id)"
      >
        <div v-if="item.cover" class="w-32 h-24 shrink-0 rounded-lg overflow-hidden relative hidden sm:block">
           <img :src="item.cover" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        </div>
        
        <div class="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-2 mb-1">
              <NTag :type="item.tagType" size="small" round class="!h-5 !text-xs">{{ item.tag }}</NTag>
              <h3 class="font-bold text-gray-900 dark:text-gray-100 truncate group-hover:text-blue-600 transition-colors">{{ item.title }}</h3>
            </div>
            <p class="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-3">{{ item.summary }}</p>
          </div>
          
          <div class="flex items-center justify-between text-xs text-gray-400">
            <div class="flex items-center gap-2">
              <NAvatar :src="item.avatar" round :size="16" />
              <span>{{ item.author }}</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="flex items-center gap-1"><SvgIcon icon="ri:eye-line" /> {{ item.reads }}关注</span>
              <span class="flex items-center gap-1"><SvgIcon icon="ri:file-text-line" /> {{ item.comments }}个内容</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
