<script setup lang="ts">
import { ref, computed } from 'vue'
import { 
  NButton, NCard, NTag, NGrid, NGi, NModal, NForm, NFormItem, 
  NInput, NSelect, NSwitch, NTimePicker, NSpace, NPopconfirm, useMessage 
} from 'naive-ui'
import { SvgIcon } from '@/components/common'

const ms = useMessage()

// --- Types ---
interface Job {
  id: string
  name: string
  agentId: string
  agentName: string
  scheduleType: 'daily' | 'weekly' | 'monthly' | 'custom'
  scheduleTime: number | null // timestamp for time picker
  scheduleDay?: string // for weekly/monthly
  status: boolean // true: active, false: inactive
  nextRunTime: string
  description: string
}

interface Agent {
  label: string
  value: string
  avatar: string
}

// --- Mock Data ---
const agents: Agent[] = [
  { label: '周报生成助手', value: 'agent-1', avatar: 'ri:file-list-3-line' },
  { label: '早安新闻播报', value: 'agent-2', avatar: 'ri:newspaper-line' },
  { label: '数据分析专家', value: 'agent-3', avatar: 'ri:bar-chart-box-line' },
  { label: '会议提醒小秘', value: 'agent-4', avatar: 'ri:calendar-event-line' },
]

const jobs = ref<Job[]>([
  {
    id: '1',
    name: '每日早报推送',
    agentId: 'agent-2',
    agentName: '早安新闻播报',
    scheduleType: 'daily',
    scheduleTime: Date.now(),
    status: true,
    nextRunTime: '2024-05-20 08:00:00',
    description: '每天早上8点推送最新的科技新闻摘要。'
  },
  {
    id: '2',
    name: '周五工作总结',
    agentId: 'agent-1',
    agentName: '周报生成助手',
    scheduleType: 'weekly',
    scheduleTime: Date.now(),
    scheduleDay: '5',
    status: false,
    nextRunTime: '2024-05-24 17:00:00',
    description: '每周五下午5点自动生成本周工作总结草稿。'
  }
])

// --- State ---
const showModal = ref(false)
const isEdit = ref(false)
const currentJobId = ref<string | null>(null)
const filterStatus = ref<'all' | 'active' | 'inactive'>('all')

const formValue = ref({
  name: '',
  agentId: null as string | null,
  scheduleType: 'daily',
  scheduleTime: Date.now(),
  scheduleDay: '1',
  description: '',
  status: true
})

const rules = {
  name: { required: true, message: '请输入任务名称', trigger: 'blur' },
  agentId: { required: true, message: '请选择智能体', trigger: ['blur', 'change'] },
  scheduleType: { required: true, message: '请选择执行周期', trigger: 'change' }
}

const scheduleOptions = [
  { label: '每天', value: 'daily' },
  { label: '每周', value: 'weekly' },
  { label: '每月', value: 'monthly' },
]

const weekOptions = [
  { label: '周一', value: '1' },
  { label: '周二', value: '2' },
  { label: '周三', value: '3' },
  { label: '周四', value: '4' },
  { label: '周五', value: '5' },
  { label: '周六', value: '6' },
  { label: '周日', value: '7' },
]

// --- Computed ---
const filteredJobs = computed(() => {
  if (filterStatus.value === 'all') return jobs.value
  const statusBool = filterStatus.value === 'active'
  return jobs.value.filter(job => job.status === statusBool)
})

// --- Methods ---
function handleCreate() {
  isEdit.value = false
  currentJobId.value = null
  formValue.value = {
    name: '',
    agentId: null,
    scheduleType: 'daily',
    scheduleTime: Date.now(),
    scheduleDay: '1',
    description: '',
    status: true
  }
  showModal.value = true
}

function handleEdit(job: Job) {
  isEdit.value = true
  currentJobId.value = job.id
  formValue.value = {
    name: job.name,
    agentId: job.agentId,
    scheduleType: job.scheduleType,
    scheduleTime: job.scheduleTime || Date.now(),
    scheduleDay: job.scheduleDay || '1',
    description: job.description,
    status: job.status
  }
  showModal.value = true
}

function handleDelete(id: string) {
  jobs.value = jobs.value.filter(j => j.id !== id)
  ms.success('任务已删除')
}

function handleRunOnce(job: Job) {
  ms.info(`正在运行任务：${job.name}`)
  // Mock run logic
  setTimeout(() => {
    ms.success(`任务 ${job.name} 执行成功`)
  }, 1000)
}

function handleSave() {
  if (!formValue.value.name || !formValue.value.agentId) {
    ms.error('请填写必要信息')
    return
  }

  const agent = agents.find(a => a.value === formValue.value.agentId)
  
  const jobData: Job = {
    id: currentJobId.value || String(Date.now()),
    name: formValue.value.name,
    agentId: formValue.value.agentId,
    agentName: agent?.label || '未知智能体',
    scheduleType: formValue.value.scheduleType as any,
    scheduleTime: formValue.value.scheduleTime,
    scheduleDay: formValue.value.scheduleDay,
    status: formValue.value.status,
    nextRunTime: '计算中...', // Mock
    description: formValue.value.description
  }

  if (isEdit.value) {
    const index = jobs.value.findIndex(j => j.id === currentJobId.value)
    if (index !== -1) {
      jobs.value[index] = jobData
      ms.success('任务更新成功')
    }
  } else {
    jobs.value.push(jobData)
    ms.success('任务创建成功')
  }
  showModal.value = false
}

function getScheduleText(job: Job) {
  const timeStr = new Date(job.scheduleTime || 0).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  if (job.scheduleType === 'daily') return `每天 ${timeStr}`
  if (job.scheduleType === 'weekly') {
    const day = weekOptions.find(w => w.value === job.scheduleDay)?.label
    return `每周${day} ${timeStr}`
  }
  return `每月 ${job.scheduleDay}日 ${timeStr}`
}
</script>

<template>
  <div class="h-full flex flex-col bg-gray-50 dark:bg-neutral-900 p-6">
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800 dark:text-gray-100">定时任务</h1>
        <p class="text-gray-500 text-sm mt-1">管理和调度您的智能体自动化任务</p>
      </div>
      <div class="flex gap-3">
        <NSelect 
          v-model:value="filterStatus" 
          :options="[
            { label: '全部状态', value: 'all' },
            { label: '运行中', value: 'active' },
            { label: '已停止', value: 'inactive' }
          ]" 
          class="w-32"
        />
        <NButton type="primary" @click="handleCreate">
          <template #icon>
            <SvgIcon icon="ri:add-line" />
          </template>
          新建任务
        </NButton>
      </div>
    </div>

    <!-- Content -->
    <div v-if="filteredJobs.length > 0">
      <NGrid x-gap="16" y-gap="16" cols="1 s:2 m:3 l:4" responsive="screen">
        <NGi v-for="job in filteredJobs" :key="job.id">
          <div class="bg-white dark:bg-neutral-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700 h-full flex flex-col">
            <!-- Card Header -->
            <div class="flex justify-between items-start mb-4">
              <div class="flex-1 mr-2">
                <h3 class="font-bold text-lg text-gray-800 dark:text-gray-100 line-clamp-1" :title="job.name">{{ job.name }}</h3>
                <p class="text-xs text-gray-400 mt-1 line-clamp-2 min-h-[2.5em]">{{ job.description || '暂无描述' }}</p>
              </div>
              <NSwitch v-model:value="job.status" size="small" />
            </div>

            <!-- Card Body -->
            <div class="bg-gray-50 dark:bg-neutral-700/50 rounded-lg p-3 mb-4">
              <div class="flex items-center gap-2 mb-2">
                <div class="w-6 h-6 rounded bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600">
                  <SvgIcon icon="ri:robot-line" />
                </div>
                <span class="text-sm font-medium">{{ job.agentName }}</span>
              </div>
              <div class="flex items-center gap-2 text-xs text-gray-500">
                <SvgIcon icon="ri:time-line" />
                <span>{{ getScheduleText(job) }}</span>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between text-sm">
              <span class="text-xs text-gray-400">下次: {{ job.nextRunTime }}</span>
              <div class="flex gap-2">
                <NButton size="tiny" secondary type="primary" @click="handleRunOnce(job)">运行</NButton>
                <NButton size="tiny" secondary @click="handleEdit(job)">编辑</NButton>
                <NPopconfirm @positive-click="handleDelete(job.id)">
                  <template #trigger>
                    <NButton size="tiny" secondary type="error">删除</NButton>
                  </template>
                  确定删除该任务吗？
                </NPopconfirm>
              </div>
            </div>
          </div>
        </NGi>
      </NGrid>
    </div>
    <div v-else class="flex-1 flex items-center justify-center">
      <div class="text-center">
        <div class="w-24 h-24 bg-gray-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400 text-4xl">
          <SvgIcon icon="ri:calendar-todo-line" />
        </div>
        <p class="text-gray-500">暂无任务，快去创建一个吧</p>
      </div>
    </div>

    <!-- Modal -->
    <NModal v-model:show="showModal" preset="card" :title="isEdit ? '编辑任务' : '新建任务'" class="w-[600px]">
      <NForm :model="formValue" :rules="rules" label-placement="left" label-width="100">
        <NFormItem label="任务名称" path="name">
          <NInput v-model:value="formValue.name" placeholder="例如：每日早报" />
        </NFormItem>
        <NFormItem label="选择智能体" path="agentId">
          <div class="w-full">
             <NGrid :x-gap="12" :y-gap="12" cols="2" class="mb-2">
              <NGi v-for="agent in agents" :key="agent.value">
                <div 
                  class="cursor-pointer border rounded-lg p-3 flex items-center gap-3 transition-all hover:shadow-sm"
                  :class="formValue.agentId === agent.value ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700'"
                  @click="formValue.agentId = agent.value"
                >
                  <div class="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-xl text-gray-600 dark:text-gray-300">
                    <SvgIcon :icon="agent.avatar" />
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="font-medium text-sm truncate">{{ agent.label }}</div>
                  </div>
                  <div v-if="formValue.agentId === agent.value" class="text-blue-500">
                    <SvgIcon icon="ri:checkbox-circle-fill" />
                  </div>
                </div>
              </NGi>
             </NGrid>
          </div>
        </NFormItem>
        <NFormItem label="执行周期" path="scheduleType">
          <NSpace vertical class="w-full">
            <NSelect v-model:value="formValue.scheduleType" :options="scheduleOptions" />
            
            <div class="flex gap-4 items-center bg-gray-50 dark:bg-neutral-800 p-3 rounded" v-if="formValue.scheduleType !== 'custom'">
              <span class="text-sm text-gray-500">执行时间:</span>
              <NSelect 
                v-if="formValue.scheduleType === 'weekly'" 
                v-model:value="formValue.scheduleDay" 
                :options="weekOptions" 
                class="w-32"
              />
              <NInput 
                v-if="formValue.scheduleType === 'monthly'" 
                v-model:value="formValue.scheduleDay" 
                placeholder="日期(1-31)" 
                class="w-32" 
              />
              <NTimePicker v-model:value="formValue.scheduleTime" format="HH:mm" />
            </div>
          </NSpace>
        </NFormItem>
        <NFormItem label="任务描述">
          <NInput v-model:value="formValue.description" type="textarea" placeholder="描述该任务的用途..." />
        </NFormItem>
        <NFormItem label="立即启用">
          <NSwitch v-model:value="formValue.status" />
        </NFormItem>
      </NForm>
      <template #footer>
        <div class="flex justify-end gap-2">
          <NButton @click="showModal = false">取消</NButton>
          <NButton type="primary" @click="handleSave">保存</NButton>
        </div>
      </template>
    </NModal>
  </div>
</template>
