<script setup lang="ts">
import { ref } from 'vue'
import { NGrid, NGi, NIcon, useMessage, NTabs, NTabPane } from 'naive-ui'
import { SvgIcon } from '@/components/common'
import { ArrowForward } from '@vicons/ionicons5'

const message = useMessage()

interface OfficeTool {
  id: string
  name: string
  icon: string
  desc: string
  color: string
  category: 'ai' | 'doc'
}

const aiTools = ref<OfficeTool[]>([
  { id: '1', name: '文案助手', icon: 'ri:quill-pen-line', desc: '智能生成日报、周报、邮件及各类公文', color: '#3b82f6', category: 'ai' },
  { id: '2', name: '多语言翻译', icon: 'ri:translate-2', desc: '支持100+种语言实时互译，保持格式不变', color: '#10b981', category: 'ai' },
  { id: '3', name: '代码专家', icon: 'ri:code-box-line', desc: '代码生成、解释、重构及Bug修复', color: '#8b5cf6', category: 'ai' },
  { id: '4', name: 'PPT生成', icon: 'ri:slideshow-line', desc: '一键生成精美演示文稿，自动排版配图', color: '#f59e0b', category: 'ai' },
  { id: '5', name: 'Excel分析', icon: 'ri:file-excel-2-line', desc: '数据清洗、公式生成及图表分析', color: '#16a34a', category: 'ai' },
  { id: '6', name: '法律顾问', icon: 'ri:scales-3-line', desc: '合同审查、法律法规查询及风险提示', color: '#ef4444', category: 'ai' },
])

const docTools = ref<OfficeTool[]>([
  { id: '7', name: 'Word转PDF', icon: 'ri:file-word-line', desc: 'Word文档批量转换为PDF', color: '#3b82f6', category: 'doc' },
  { id: '8', name: 'Excel转PDF', icon: 'ri:file-excel-line', desc: 'Excel表格转换为PDF文档', color: '#10b981', category: 'doc' },
  { id: '9', name: 'PPT转PDF', icon: 'ri:file-ppt-line', desc: '演示文稿转换为PDF格式', color: '#f97316', category: 'doc' },
  { id: '10', name: '图片转PDF', icon: 'ri:image-line', desc: '多张图片合并转换为PDF', color: '#8b5cf6', category: 'doc' },
  { id: '11', name: 'PDF转Word', icon: 'ri:file-pdf-line', desc: '高精度PDF转Word，保留原文档格式', color: '#ef4444', category: 'doc' },
  { id: '12', name: 'PDF转Excel', icon: 'ri:table-line', desc: 'PDF表格提取转换为Excel', color: '#10b981', category: 'doc' },
  { id: '13', name: 'PDF转PPT', icon: 'ri:slideshow-line', desc: 'PDF转换为可编辑PPT演示文稿', color: '#f97316', category: 'doc' },
  { id: '14', name: 'PDF合并', icon: 'ri:merge-cells-horizontal', desc: '多个PDF文档合并为一个', color: '#6366f1', category: 'doc' },
])

function handleUse(tool: OfficeTool) {
  message.success(`启动应用：${tool.name}`)
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6 overflow-y-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-800 dark:text-gray-100">办公助手</h1>
      <p class="text-gray-500 mt-2">全能型AI办公套件与文档处理工具，提升您的工作效率</p>
    </div>

    <NTabs type="line" animated>
      <NTabPane name="ai" tab="AI 智能助手">
        <NGrid :x-gap="24" :y-gap="24" cols="1 s:2 m:3 l:4" responsive="screen">
          <NGi v-for="tool in aiTools" :key="tool.id">
            <div 
              class="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer group border border-gray-100 dark:border-gray-700 h-full flex flex-col"
              @click="handleUse(tool)"
            >
              <div class="flex items-center justify-between mb-4">
                <div 
                  class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                  :style="{ backgroundColor: `${tool.color}15`, color: tool.color }"
                >
                  <SvgIcon :icon="tool.icon" />
                </div>
                <div class="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400">
                  <NIcon :component="ArrowForward" size="20" />
                </div>
              </div>
              
              <h3 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{{ tool.name }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{{ tool.desc }}</p>
              
              <div class="mt-auto">
                 <span class="text-xs font-medium px-2 py-1 rounded bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">AI 驱动</span>
              </div>
            </div>
          </NGi>
        </NGrid>
      </NTabPane>
      
      <NTabPane name="doc" tab="文档处理工具">
        <NGrid :x-gap="24" :y-gap="24" cols="1 s:2 m:3 l:4" responsive="screen">
          <NGi v-for="tool in docTools" :key="tool.id">
            <div 
              class="bg-white dark:bg-neutral-800 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all cursor-pointer group border border-gray-100 dark:border-gray-700 h-full flex flex-col"
              @click="handleUse(tool)"
            >
              <div class="flex items-center justify-between mb-4">
                <div 
                  class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                  :style="{ backgroundColor: `${tool.color}15`, color: tool.color }"
                >
                  <SvgIcon :icon="tool.icon" />
                </div>
                <div class="opacity-0 group-hover:opacity-100 transition-opacity text-gray-400">
                  <NIcon :component="ArrowForward" size="20" />
                </div>
              </div>
              
              <h3 class="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{{ tool.name }}</h3>
              <p class="text-gray-500 text-sm leading-relaxed mb-4 flex-1">{{ tool.desc }}</p>
              
              <div class="mt-auto">
                 <span class="text-xs font-medium px-2 py-1 rounded bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400">文档工具</span>
              </div>
            </div>
          </NGi>
        </NGrid>
      </NTabPane>
    </NTabs>
  </div>
</template>
