<script setup lang="ts">
import { ref, reactive } from 'vue'
import { NButton, NInput, NIcon, NText, useMessage } from 'naive-ui'
import { PhonePortraitOutline, KeyOutline, LogInOutline } from '@vicons/ionicons5'
import { validatePhone, validateSmsCode } from '@/utils/validators'
import { sendSmsCode } from '@/api/auth'

const emit = defineEmits<{
  (e: 'submit', data: { phone: string; code: string }): void
}>()

const props = defineProps<{
  loading?: boolean
}>()

const message = useMessage()

// 表单数据
const form = reactive({
  phone: '',
  code: ''
})

// 表单错误
const errors = reactive({
  phone: '',
  code: ''
})

// 验证码倒计时
const countdown = ref(0)
let countdownTimer: number | null = null

// 验证表单
function validate(): boolean {
  let isValid = true

  if (!form.phone) {
    errors.phone = '请输入手机号'
    isValid = false
  } else if (!validatePhone(form.phone)) {
    errors.phone = '请输入正确的手机号'
    isValid = false
  } else {
    errors.phone = ''
  }

  if (!form.code) {
    errors.code = '请输入验证码'
    isValid = false
  } else if (!validateSmsCode(form.code)) {
    errors.code = '验证码格式错误'
    isValid = false
  } else {
    errors.code = ''
  }

  return isValid
}

// 获取验证码
async function handleGetCode() {
  if (!form.phone) {
    errors.phone = '请输入手机号'
    return
  }
  if (!validatePhone(form.phone)) {
    errors.phone = '请输入正确的手机号'
    return
  }
  errors.phone = ''

  try {
    // 调用发送验证码接口
    await sendSmsCode(form.phone, 'login')
    message.success('验证码已发送')
    startCountdown()
  } catch (error: any) {
    message.error(error.message || '发送验证码失败')
  }
}

// 开始倒计时
function startCountdown() {
  countdown.value = 60
  countdownTimer = window.setInterval(() => {
    countdown.value--
    if (countdown.value <= 0) {
      if (countdownTimer) {
        clearInterval(countdownTimer)
        countdownTimer = null
      }
    }
  }, 1000)
}

// 提交表单
function handleSubmit() {
  if (!validate()) return
  emit('submit', { phone: form.phone, code: form.code })
}

// 设置验证码错误
function setCodeError(msg: string) {
  errors.code = msg
}

// 清空表单
function clearForm() {
  form.phone = ''
  form.code = ''
  errors.phone = ''
  errors.code = ''
}

defineExpose({
  setCodeError,
  clearForm
})
</script>

<template>
  <div class="phone-login-form">
    <div class="input-group">
      <div class="input-label-row">
        <NText strong class="input-label">手机号</NText>
        <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
      </div>
      <NInput
        v-model:value="form.phone"
        placeholder="请输入手机号"
        round
        clearable
        class="custom-input"
        :status="errors.phone ? 'error' : undefined"
        maxlength="11"
      >
        <template #prefix>
          <NIcon :component="PhonePortraitOutline" />
        </template>
      </NInput>
    </div>

    <div class="input-group">
      <div class="input-label-row">
        <NText strong class="input-label">验证码</NText>
        <div v-if="errors.code" class="error-message">{{ errors.code }}</div>
      </div>
      <div class="code-input-wrapper">
        <NInput
          v-model:value="form.code"
          placeholder="请输入验证码"
          round
          clearable
          class="custom-input code-input"
          :status="errors.code ? 'error' : undefined"
          maxlength="6"
        >
          <template #prefix>
            <NIcon :component="KeyOutline" />
          </template>
        </NInput>
        <NButton :disabled="countdown > 0" @click="handleGetCode" class="get-code-btn">
          {{ countdown > 0 ? `${countdown}s后重新获取` : '获取验证码' }}
        </NButton>
      </div>
    </div>

    <div class="action-buttons">
      <NButton
        type="primary"
        block
        :loading="loading"
        @click="handleSubmit"
        class="login-button"
      >
        <template #icon>
          <NIcon :component="LogInOutline" />
        </template>
        登录
      </NButton>
    </div>
  </div>
</template>

<style scoped>
.phone-login-form {
  padding-top: 20px;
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

.custom-input {
  transition: all 0.3s ease;
}

.code-input-wrapper {
  display: flex;
  gap: 12px;
}

.code-input {
  flex: 1;
}

.get-code-btn {
  white-space: nowrap;
  min-width: 120px;
}

.action-buttons {
  margin-top: 1.5rem;
}

.login-button {
  height: 40px;
  font-size: 16px;
}
</style>
