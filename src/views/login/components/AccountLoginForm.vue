<script setup lang="ts">
import { reactive } from 'vue'
import { NButton, NInput, NIcon, NText, NCheckbox } from 'naive-ui'
import { PersonOutline, LockClosedOutline, LogInOutline } from '@vicons/ionicons5'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const emit = defineEmits<{
  (e: 'submit', data: { username: string; password: string; remember: boolean }): void
  (e: 'forgotPassword'): void
}>()

const props = defineProps<{
  loading?: boolean
}>()

// 表单数据
const form = reactive({
  username: '',
  password: '',
  remember: false
})

// 表单错误
const errors = reactive({
  username: '',
  password: ''
})

// 验证表单
function validate(): boolean {
  let isValid = true

  if (!form.username) {
    errors.username = t('login.usernameRequired')
    isValid = false
  } else {
    errors.username = ''
  }

  if (!form.password) {
    errors.password = t('login.passwordRequired')
    isValid = false
  } else {
    errors.password = ''
  }

  return isValid
}

// 提交表单
function handleSubmit() {
  if (!validate()) return
  emit('submit', {
    username: form.username,
    password: form.password,
    remember: form.remember
  })
}

// 忘记密码
function handleForgotPassword() {
  emit('forgotPassword')
}

// 设置错误信息
function setError(field: 'username' | 'password', msg: string) {
  errors[field] = msg
}

// 清空表单
function clearForm() {
  form.username = ''
  form.password = ''
  form.remember = false
  errors.username = ''
  errors.password = ''
}

defineExpose({
  setError,
  clearForm
})
</script>

<template>
  <div class="account-login-form">
    <div class="input-group">
      <div class="input-label-row">
        <NText strong class="input-label">{{ $t("login.username") }}</NText>
        <div v-if="errors.username" class="error-message">{{ errors.username }}</div>
      </div>
      <NInput
        v-model:value="form.username"
        :placeholder="$t('login.enterEmailOrPhone')"
        round
        clearable
        class="custom-input"
        :status="errors.username ? 'error' : undefined"
      >
        <template #prefix>
          <NIcon :component="PersonOutline" />
        </template>
      </NInput>
    </div>

    <div class="input-group">
      <div class="input-label-row">
        <NText strong class="input-label">{{ $t("login.password") }}</NText>
        <div v-if="errors.password" class="error-message">{{ errors.password }}</div>
      </div>
      <NInput
        v-model:value="form.password"
        type="password"
        :placeholder="$t('login.enterPassword')"
        round
        show-password-on="click"
        class="custom-input"
        :status="errors.password ? 'error' : undefined"
      >
        <template #prefix>
          <NIcon :component="LockClosedOutline" />
        </template>
      </NInput>
    </div>

    <div class="options-row">
      <NCheckbox v-model:checked="form.remember">
        记住我
      </NCheckbox>
      <NButton text @click="handleForgotPassword" class="forgot-password">
        {{ $t("login.forgotPassword") }}
      </NButton>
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
        {{ $t("login.login") }}
      </NButton>
    </div>
  </div>
</template>

<style scoped>
.account-login-form {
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

.options-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.forgot-password {
  font-size: 14px;
}

.action-buttons {
  margin-bottom: 1rem;
}

.login-button {
  height: 40px;
  font-size: 16px;
}
</style>
