<script setup lang="ts">
import { ref, reactive } from 'vue'
import { NButton, NInput, NIcon, NText, NSteps, NStep, NResult, useMessage } from 'naive-ui'
import { PhonePortraitOutline, KeyOutline, LockClosedOutline, CheckmarkCircleOutline } from '@vicons/ionicons5'
import { validatePhone, validateSmsCode, validatePassword, validatePasswordMatch } from '@/utils/validators'

const emit = defineEmits<{
  (e: 'success'): void
  (e: 'back'): void
}>()

const message = useMessage()

// 当前步骤
const currentStep = ref(1)

// 表单数据
const form = reactive({
  phone: '',
  code: '',
  newPassword: '',
  confirmPassword: ''
})

// 表单错误
const errors = reactive({
  phone: '',
  code: '',
  newPassword: '',
  confirmPassword: ''
})

// 验证码倒计时
const countdown = ref(0)
let countdownTimer: number | null = null

// 加载状态
const loading = ref(false)

// 验证手机号
function validateStep1(): boolean {
  if (!form.phone) {
    errors.phone = '请输入手机号'
    return false
  }
  if (!validatePhone(form.phone)) {
    errors.phone = '请输入正确的手机号'
    return false
  }
  errors.phone = ''
  return true
}

// 验证验证码
function validateStep2(): boolean {
  if (!form.code) {
    errors.code = '请输入验证码'
    return false
  }
  if (!validateSmsCode(form.code)) {
    errors.code = '验证码格式错误'
    return false
  }
  errors.code = ''
  return true
}

// 验证新密码
function validateStep3(): boolean {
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

// 获取验证码
async function handleGetCode() {
  if (!validateStep1()) return

  try {
    // 调用发送验证码接口
    // await sendSmsCode(form.phone, 'reset')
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

// 下一步
async function handleNext() {
  if (currentStep.value === 1) {
    if (!validateStep1()) return
    // 发送验证码
    await handleGetCode()
    currentStep.value = 2
  } else if (currentStep.value === 2) {
    if (!validateStep2()) return
    currentStep.value = 3
  } else if (currentStep.value === 3) {
    if (!validateStep3()) return
    await handleSubmit()
  }
}

// 提交重置密码
async function handleSubmit() {
  try {
    loading.value = true
    // 调用重置密码接口
    // await resetPassword(form.phone, form.code, form.newPassword)
    message.success('密码重置成功')
    currentStep.value = 4
  } catch (error: any) {
    message.error(error.message || '密码重置失败')
  } finally {
    loading.value = false
  }
}

// 返回登录
function handleBack() {
  emit('back')
}

// 完成
function handleFinish() {
  emit('success')
}
</script>

<template>
  <div class="reset-password-form">
    <NSteps :current="currentStep" class="steps">
      <NStep title="验证手机" />
      <NStep title="输入验证码" />
      <NStep title="设置新密码" />
      <NStep title="完成" />
    </NSteps>

    <div class="step-content">
      <!-- 步骤1：输入手机号 -->
      <div v-if="currentStep === 1" class="step-form">
        <div class="input-group">
          <div class="input-label-row">
            <NText strong class="input-label">手机号</NText>
            <div v-if="errors.phone" class="error-message">{{ errors.phone }}</div>
          </div>
          <NInput
            v-model:value="form.phone"
            placeholder="请输入注册时的手机号"
            clearable
            :status="errors.phone ? 'error' : undefined"
            maxlength="11"
          >
            <template #prefix>
              <NIcon :component="PhonePortraitOutline" />
            </template>
          </NInput>
        </div>
      </div>

      <!-- 步骤2：输入验证码 -->
      <div v-else-if="currentStep === 2" class="step-form">
        <p class="step-tip">验证码已发送至 {{ form.phone }}</p>
        <div class="input-group">
          <div class="input-label-row">
            <NText strong class="input-label">验证码</NText>
            <div v-if="errors.code" class="error-message">{{ errors.code }}</div>
          </div>
          <div class="code-input-wrapper">
            <NInput
              v-model:value="form.code"
              placeholder="请输入验证码"
              clearable
              :status="errors.code ? 'error' : undefined"
              maxlength="6"
            >
              <template #prefix>
                <NIcon :component="KeyOutline" />
              </template>
            </NInput>
            <NButton :disabled="countdown > 0" @click="handleGetCode" class="get-code-btn">
              {{ countdown > 0 ? `${countdown}s` : '重新获取' }}
            </NButton>
          </div>
        </div>
      </div>

      <!-- 步骤3：设置新密码 -->
      <div v-else-if="currentStep === 3" class="step-form">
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

      <!-- 步骤4：完成 -->
      <div v-else-if="currentStep === 4" class="step-form">
        <NResult status="success" title="密码重置成功" description="您的密码已成功重置，请使用新密码登录">
          <template #icon>
            <NIcon :component="CheckmarkCircleOutline" size="64" color="#18a058" />
          </template>
        </NResult>
      </div>
    </div>

    <div class="step-actions">
      <NButton v-if="currentStep < 4" @click="handleBack">返回登录</NButton>
      <NButton
        v-if="currentStep < 4"
        type="primary"
        :loading="loading"
        @click="handleNext"
      >
        {{ currentStep === 3 ? '确认重置' : '下一步' }}
      </NButton>
      <NButton v-if="currentStep === 4" type="primary" @click="handleFinish">
        返回登录
      </NButton>
    </div>
  </div>
</template>

<style scoped>
.reset-password-form {
  padding: 20px 0;
}

.steps {
  margin-bottom: 32px;
}

.step-content {
  min-height: 200px;
}

.step-form {
  max-width: 400px;
  margin: 0 auto;
}

.step-tip {
  text-align: center;
  color: var(--n-text-color-2);
  margin-bottom: 24px;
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

.code-input-wrapper {
  display: flex;
  gap: 12px;
}

.get-code-btn {
  white-space: nowrap;
  min-width: 100px;
}

.step-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 32px;
}
</style>
