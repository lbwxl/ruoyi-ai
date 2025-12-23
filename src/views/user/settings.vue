<script setup lang="ts">
import { ref } from 'vue'
import { NForm, NFormItem, NInput, NSwitch, NSelect, NButton, useMessage, NDivider } from 'naive-ui'

const message = useMessage()

const generalForm = ref({
  theme: 'system',
  language: 'zh-CN',
  fontSize: 'medium',
})

const notificationForm = ref({
  emailNotify: true,
  pushNotify: false,
  marketingNotify: false,
})

const securityForm = ref({
  mfa: false,
})

const themeOptions = [
  { label: '跟随系统', value: 'system' },
  { label: '亮色模式', value: 'light' },
  { label: '暗色模式', value: 'dark' },
]

const langOptions = [
  { label: '简体中文', value: 'zh-CN' },
  { label: 'English', value: 'en-US' },
]

function handleSave() {
  message.success('设置已保存')
}
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <div class="mb-8">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">账号设置</h1>
      <p class="text-gray-500 dark:text-gray-400 mt-1">管理您的账号偏好和安全设置</p>
    </div>

    <div class="bg-white dark:bg-neutral-800 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 space-y-8">
      <!-- 通用设置 -->
      <section>
        <h2 class="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">通用设置</h2>
        <NForm :model="generalForm" label-placement="left" label-width="120">
          <NFormItem label="界面主题">
            <NSelect v-model:value="generalForm.theme" :options="themeOptions" />
          </NFormItem>
          <NFormItem label="语言偏好">
            <NSelect v-model:value="generalForm.language" :options="langOptions" />
          </NFormItem>
        </NForm>
      </section>

      <NDivider />

      <!-- 通知设置 -->
      <section>
        <h2 class="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">通知设置</h2>
        <NForm :model="notificationForm" label-placement="left" label-width="120">
          <NFormItem label="邮件通知">
            <div class="flex items-center justify-between w-full">
              <span class="text-gray-500 text-sm">接收重要的账户和安全通知</span>
              <NSwitch v-model:value="notificationForm.emailNotify" />
            </div>
          </NFormItem>
          <NFormItem label="推送通知">
            <div class="flex items-center justify-between w-full">
              <span class="text-gray-500 text-sm">接收浏览器推送消息</span>
              <NSwitch v-model:value="notificationForm.pushNotify" />
            </div>
          </NFormItem>
        </NForm>
      </section>

      <NDivider />

      <!-- 安全设置 -->
      <section>
        <h2 class="text-lg font-bold mb-4 text-gray-800 dark:text-gray-100">安全设置</h2>
        <NForm :model="securityForm" label-placement="left" label-width="120">
          <NFormItem label="修改密码">
            <NButton>重置密码</NButton>
          </NFormItem>
          <NFormItem label="双重认证">
            <div class="flex items-center justify-between w-full">
              <span class="text-gray-500 text-sm">启用两步验证提高账号安全性</span>
              <NSwitch v-model:value="securityForm.mfa" />
            </div>
          </NFormItem>
        </NForm>
      </section>

      <div class="flex justify-end pt-4">
        <NButton type="primary" size="large" @click="handleSave">
          保存更改
        </NButton>
      </div>
    </div>
  </div>
</template>
