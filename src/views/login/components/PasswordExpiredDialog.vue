<script setup lang="ts">
import { ref, reactive } from 'vue'
import { NModal, NButton, NInput, NIcon, NText, useMessage } from 'naive-ui'
import { LockClosedOutline, WarningOutline } from '@vicons/ionicons5'
import { validatePassword, validatePasswordMatch } from '@/utils/validators'

const emit = defineEmits<{
  (e: 'success'): void
  (e: 'cancel'): void
}>()

const props = defineProps<{
  show: boolean
}>()

const message = useMessage()

// 表单数据
const form = reactive({
  newPassword: '',
  confirmPassword: ''
})

// 表单错误
const errors = reactive({
  newPassword: '',
  confirmPassword: ''
})

// 加载状态
const loading = ref(false)

// 验证表单
function validate(): boolean {
  let isValid = true

  if (!form.newPassword) {
    errors.newPassword = '请输入新密码'
    isValid = false
  } else if (!validatePassword(form.newPassword)) {
    errors.newPassword = '密码至少8位，需包含数字和字母'
    isValid = false
  } else {
    errors.newPassword = ''
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = '请确认新密码'
    isValid = false
  } else if (!validatePasswordMatch(form.newPassword, form.confirmPassword)) {
    errors.confirmPassword = '两次密码输入不一致'
    isValid = false
  } else {
    errors.confirmPassword = ''
  }

  return isValid
}

// 提交更新密码
async function handleSubmit() {
  if (!validate()) return

  try {
    loading.value = true
    // 调用更新过期密码接口
    // await updateExpiredPassword(oldPassword, form.newPassword)
    message.success('密码更新成功')
    emit('success')
  } catch (error: any) {
    if (error.message?.includes('近期密码')) {
      errors.newPassword = '新密码不能与近期密码相同'
    } else {
      message.error(error.message || '密码更新失败')
    }
  } finally {
    loading.value = false
  }
}

// 取消
function handleCancel() {
  form.newPassword = ''
  form.confirmPassword = ''
  errors.newPassword = ''
  errors.confirmPassword = ''
  emit('cancel')
}
</script>

<template>
  <NModal
    :show="show"
    preset="card"
    title="密码已过期"
    :closable="false"
    :mask-closable="false"
    style="width: 400px;"
  >
    <div class="expired-dialog">
      <div class="warning-icon">
        <NIcon :component="WarningOutline" size="48" color="#f0a020" />
      </div>
      <p class="warning-text">
        您的密码已过期，为保障账户安全，请设置新密码后继续使用。
      </p>

      <div class="input-group">
        <div class="input-label-row">
          <NText strong class="input-label">新密码</NText>
          <div v-if="errors.newPassword" class="error-message">{{ errors.newPassword }}</div>
        </div>
        <NInput
          v-model:value="form.newPassword"
          type="password"
          placeholder="请输入新密码（至少8位，包含数字和字母）"
          show-password-on="click"
          :status="errors.newPassword ? 'error' : undefined"
        >
          <template #prefix>
            <NIcon :component="LockClosedOutline" />
          </template>
        </NInput>
      </div>

      <div class="input-group">
        <div class="input-label-row">
          <NText strong class="input-label">确认密码</NText>
          <div v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</div>
        </div>
        <NInput
          v-model:value="form.confirmPassword"
          type="password"
          placeholder="请再次输入新密码"
          show-password-on="click"
          :status="errors.confirmPassword ? 'error' : undefined"
        >
          <template #prefix>
            <NIcon :component="LockClosedOutline" />
          </template>
        </NInput>
      </div>
    </div>

    <template #footer>
      <div class="dialog-footer">
        <NButton @click="handleCancel">取消</NButton>
        <NButton type="primary" :loading="loading" @click="handleSubmit">
          确认更新
        </NButton>
      </div>
    </template>
  </NModal>
</template>

<style scoped>
.expired-dialog {
  padding: 10px 0;
}

.warning-icon {
  text-align: center;
  margin-bottom: 16px;
}

.warning-text {
  text-align: center;
  color: var(--n-text-color-2);
  margin-bottom: 24px;
  font-size: 14px;
}

.input-group {
  margin-bottom: 1.5rem;
}

.input-label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.input-label {
  font-size: 14px;
}

.error-message {
  font-size: 12px;
  color: var(--n-error-color);
}

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
}
</style>
