<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  NButton, NInput, NSpin, NText, useMessage,
  NIcon, useThemeVars, NTabs, NTabPane, NCheckbox
} from 'naive-ui'
import { LoginFrom } from '@/typings/user'
import {
  PersonOutline,
  LockClosedOutline,
  LogInOutline,
  PhonePortraitOutline,
  KeyOutline,
  QrCodeOutline,
  RefreshOutline,
  LogoWechat,
  DesktopOutline
} from '@vicons/ionicons5'

import { useUserStore } from '@/store/modules/user'
import { useI18n } from 'vue-i18n'
import { validatePhone } from '@/utils/validators'

enum LoginType {
  WECHAT = 'wechat',
  PHONE = 'phone',
  ACCOUNT = 'account'
}

const { t } = useI18n()
const userStore = useUserStore()
import { sendSmsCode } from '@/api/auth'

const router = useRouter()
const message = useMessage()
const themeVars = useThemeVars()

const currentLoginType = ref<LoginType>(LoginType.WECHAT)
const isQrLogin = ref(true)

const loginForm = reactive<LoginFrom>({
  username: '',
  password: '',
  type: ''
})

const phoneForm = reactive({
  phone: '',
  code: ''
})

const wechatState = reactive({
  qrCodeUrl: '',
  loading: false,
  expired: false,
  ticket: ''
})

const countdown = ref(0)
let countdownTimer: number | null = null
const loginLoading = ref(false)
const pageLoading = ref(false)
const rememberMe = ref(false)
const smsUuid = ref('')

const formErrors = reactive({
  username: '',
  password: '',
  phone: '',
  code: ''
})

const logoUrl = 'https://lanhu-oss-proxy.lanhuapp.com/SketchPng93bf4df8a174ac3bdaba4fa78c4d58c91835164c0e408f3d9087bafc76830eb5'
const illustrationUrl = 'https://lanhu-oss-proxy.lanhuapp.com/SketchPng4a9ac098cef761a459573526298d5bc3588763d06cfcf1ebe8a1fd6e15488c43'

watch(currentLoginType, () => {
  clearForms()
})

function toggleLoginMode() {
  isQrLogin.value = !isQrLogin.value
  if (isQrLogin.value) {
    currentLoginType.value = LoginType.WECHAT
  } else {
    currentLoginType.value = LoginType.PHONE
  }
}

function clearForms() {
  loginForm.username = ''
  loginForm.password = ''
  phoneForm.phone = ''
  phoneForm.code = ''
  formErrors.username = ''
  formErrors.password = ''
  formErrors.phone = ''
  formErrors.code = ''
}

function validateAccountForm() {
  let isValid = true
  if (!loginForm.username) {
    formErrors.username = t('login.usernameRequired')
    isValid = false
  } else {
    formErrors.username = ''
  }
  if (!loginForm.password) {
    formErrors.password = t('login.passwordRequired')
    isValid = false
  } else {
    formErrors.password = ''
  }
  return isValid
}

function validatePhoneForm() {
  let isValid = true
  if (!phoneForm.phone) {
    formErrors.phone = '请输入手机号'
    isValid = false
  } else if (!validatePhone(phoneForm.phone)) {
    formErrors.phone = '请输入正确的手机号'
    isValid = false
  } else {
    formErrors.phone = ''
  }
  if (!phoneForm.code) {
    formErrors.code = '请输入验证码'
    isValid = false
  } else {
    // 移除这里自动清除错误的逻辑，因为可能已经有后端返回的验证码错误
    // 只有当用户修改了输入时（通过watch），或者点击登录重新验证时才处理
    if (!formErrors.code.includes('验证码错误')) {
        formErrors.code = ''
    }
  }
  return isValid
}

watch(() => phoneForm.code, (newVal) => {
  // 只要用户有输入动作，就清除之前的错误提示，给用户重新输入的机会
  if (formErrors.code) {
    formErrors.code = ''
  }
})

async function handleAccountLogin() {
  if (!validateAccountForm()) return
  try {
    loginLoading.value = true
    await userStore.userLogin(loginForm)
    message.success(t('login.loginSuccess'))
    router.push('/')
  } catch (error: any) {
    message.error(error.message || t('login.loginFailed'))
  } finally {
    loginLoading.value = false
  }
}

async function handlePhoneLogin() {
  // 点击登录时，先重置所有错误状态，给一次全新的验证机会
  formErrors.code = '' 
  if (!validatePhoneForm()) return
  try {
    loginLoading.value = true
    await userStore.userLogin({
      username: phoneForm.phone,
      password: phoneForm.code,
      type: 'phone',
      code: phoneForm.code,
      uuid: smsUuid.value
    } as LoginFrom)
    message.success(t('login.loginSuccess'))
    router.push('/')
  } catch (error: any) {
    const errMsg = error?.message || error?.msg || t('login.loginFailed')
    if (errMsg.includes('验证码')) {
      formErrors.code = errMsg || '验证码错误'
    } else {
      formErrors.code = errMsg
    }
  } finally {
    loginLoading.value = false
  }
}

async function handleGetCode() {
  if (!phoneForm.phone) {
    formErrors.phone = '请输入手机号'
    return
  }
  if (!validatePhone(phoneForm.phone)) {
    formErrors.phone = '请输入正确的手机号'
    return
  }
  formErrors.phone = ''
  try {
    const resp = await sendSmsCode(phoneForm.phone, 'login')
    smsUuid.value = (resp && resp.data && (resp.data.uuid || resp.data.Uuid || resp.data.id)) ? (resp.data.uuid || resp.data.Uuid || resp.data.id) : phoneForm.phone
    message.success('验证码已发送')
    startCountdown()
  } catch (error: any) {
    const msg = error.message || '发送验证码失败'
    if (typeof msg === 'string' && (msg.includes('流控') || msg.includes('Permits'))) {
      const m = msg.match(/Permits:(\d+)/)
      const permits = m ? Number(m[1]) : undefined
      message.error(`已达到每小时上限${permits ?? ''}次，请稍后重试`)
      startCountdown(3600)
    } else {
      message.error(msg)
    }
  }
}

function startCountdown(seconds: number = 60) {
  countdown.value = seconds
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

async function getWeChatQRCode() {
  wechatState.loading = true
  wechatState.expired = false
  try {
    wechatState.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=wechat_login_${Date.now()}`
  } catch (error: any) {
    message.error('获取二维码失败')
  } finally {
    wechatState.loading = false
  }
}

function refreshQRCode() {
  getWeChatQRCode()
}

function navigateToRegister() {
  router.push('/regist')
}

function navigateToReset() {
  router.push('/resetpassword')
}

const brandSectionStyle = computed(() => {
  return {
    backgroundImage: `url(${illustrationUrl})`,
    backgroundSize: 'contain',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  }
})

getWeChatQRCode()
</script>

<template>
  <div class="login-container">
    <NSpin :show="pageLoading">
      <div class="login-layout">
        <!-- 左侧区域 -->
        <div class="left-panel">
          <!-- Logo -->
          <div class="logo-header">
            <img :src="logoUrl" alt="logo" class="logo-img" />
            <span class="logo-text">小豆同学</span>
          </div>

          <!-- 登录卡片 -->
          <div class="login-card-wrapper">
            <div class="welcome-header">
              <h2 class="title">欢迎登录系统</h2>
              <p class="subtitle">Welcome</p>
            </div>
            
            <div class="login-card">
              <!-- 角标切换 -->
              <div class="corner-mark" @click="toggleLoginMode">
                <div class="corner-mark-bg"></div>
                <NIcon :component="isQrLogin ? DesktopOutline : QrCodeOutline" class="corner-icon" />
                <div class="corner-tooltip">{{ isQrLogin ? '手机号登录' : '微信扫码' }}</div>
              </div>

              <!-- 微信扫码登录 -->
              <div v-if="isQrLogin" class="qr-login-view">
                <div class="qr-title">微信扫码一键登录</div>
                <div class="qrcode-container">
                  <NSpin :show="wechatState.loading">
                    <div v-if="wechatState.expired" class="qrcode-expired">
                      <p>二维码已过期</p>
                      <NButton type="primary" @click="refreshQRCode">
                        <template #icon><NIcon :component="RefreshOutline" /></template>
                        刷新
                      </NButton>
                    </div>
                    <img v-else-if="wechatState.qrCodeUrl" :src="wechatState.qrCodeUrl" alt="微信登录二维码" class="qrcode-image" />
                  </NSpin>
                </div>
                <div class="other-methods">
                  <div class="divider-text">其他登录方式</div>
                  <div class="method-icons">
                    <div class="method-icon-btn wechat-active">
                      <NIcon :component="LogoWechat" />
                    </div>
                  </div>
                </div>
              </div>

              <!-- 表单登录 -->
              <div v-else class="form-login-view">
                <NTabs v-model:value="currentLoginType" type="line" justify-content="start" class="custom-tabs">
                  <NTabPane name="phone" tab="手机验证码">
                    <div class="form-content">
                      <div class="input-group">
                        <div class="input-label-row">
                          <NText strong class="input-label">手机号</NText>
                        </div>
                        <NInput v-model:value="phoneForm.phone" placeholder="请输入手机号" round clearable class="custom-input" :status="formErrors.phone ? 'error' : undefined" maxlength="11">
                          <template #prefix><NIcon :component="PhonePortraitOutline" /></template>
                        </NInput>
                        <div v-if="formErrors.phone" class="error-message">{{ formErrors.phone }}</div>
                      </div>
                      <div class="input-group">
                        <div class="input-label-row">
                          <NText strong class="input-label">验证码</NText>
                        </div>
                        <div class="code-input-wrapper">
                          <NInput v-model:value="phoneForm.code" placeholder="请输入验证码" round clearable class="custom-input code-input" :status="formErrors.code ? 'error' : undefined" maxlength="6">
                            <template #prefix><NIcon :component="KeyOutline" /></template>
                          </NInput>
                          <NButton :disabled="countdown > 0" @click="handleGetCode" class="get-code-btn">
                            {{ countdown > 0 ? `${countdown}s后重新获取` : '获取验证码' }}
                          </NButton>
                        </div>
                        <div v-if="formErrors.code" class="error-message">{{ formErrors.code }}</div>
                      </div>
                      <div class="action-buttons">
                        <NButton type="primary" block :loading="loginLoading" @click="handlePhoneLogin" class="login-button">
                          登录
                        </NButton>
                      </div>
                    </div>
                  </NTabPane>
                  <NTabPane name="account" tab="账号密码">
                    <div class="form-content">
                      <div class="input-group">
                        <div class="input-label-row">
                          <NText strong class="input-label">账号</NText>
                        </div>
                        <NInput v-model:value="loginForm.username" placeholder="请输入登录账号" round clearable class="custom-input" :status="formErrors.username ? 'error' : undefined">
                          <template #prefix><NIcon :component="PersonOutline" /></template>
                        </NInput>
                        <div v-if="formErrors.username" class="error-message">{{ formErrors.username }}</div>
                      </div>
                      <div class="input-group">
                        <div class="input-label-row">
                          <NText strong class="input-label">密码</NText>
                        </div>
                        <NInput v-model:value="loginForm.password" type="password" placeholder="请输入登录密码" round show-password-on="click" class="custom-input" :status="formErrors.password ? 'error' : undefined">
                          <template #prefix><NIcon :component="LockClosedOutline" /></template>
                        </NInput>
                        <div v-if="formErrors.password" class="error-message">{{ formErrors.password }}</div>
                      </div>
                      <div class="options-row">
                        <NCheckbox v-model:checked="rememberMe">记住我</NCheckbox>
                        <NButton text @click="navigateToReset" class="forgot-password">忘记密码</NButton>
                      </div>
                      <div class="action-buttons">
                        <NButton type="primary" block :loading="loginLoading" @click="handleAccountLogin" class="login-button">
                          登录
                        </NButton>
                      </div>
                    </div>
                  </NTabPane>
                </NTabs>
              </div>

              <div class="agreement-text">
                注册登录即代表同意小豆同学 <a href="#" class="text-blue-500">《用户协议》</a> 和 <a href="#" class="text-blue-500">《隐私政策》</a>
              </div>
            </div>
            
            <div class="register-prompt">
               <NButton text type="primary" @click="navigateToRegister">注册账户</NButton>
            </div>
          </div>

          <div class="copyright">
            Copyright ◎ 上海豆一科技智能科技有限公司 公安备案号11040XXXX56789 沪ICP备20XXXX56号
          </div>
        </div>

        <!-- 右侧图片区域 -->
        <div class="right-panel">
           <div class="brand-bg-image" :style="brandSectionStyle"></div>
           <div class="brand-text-content">
             <h2 class="brand-slogan">连接每个应用程序</h2>
             <p class="brand-sub-slogan">一站式易用定制化仪表板，包罗你一切的需要</p>
           </div>
        </div>
      </div>
    </NSpin>
  </div>
</template>

<style scoped>
.login-container {
  min-height: 100vh;
  width: 100vw;
  background-color: white;
  overflow: hidden;
}
html.dark .login-container {
  background-color: #111827;
}

.login-layout {
  display: flex;
  width: 100%;
  height: 100vh;
}

/* Left Panel */
.left-panel {
  width: 50%;
  padding: 40px 60px;
  display: flex;
  flex-direction: column;
  position: relative;
  background: white;
  z-index: 10;
}
html.dark .left-panel {
  background: #1f2937;
}

.logo-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
}
.logo-img { width: 32px; height: 32px; }
.logo-text { font-size: 18px; font-weight: 600; color: #1f2937; }

.login-card-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 480px;
  margin: 0 auto;
  width: 100%;
}

.welcome-header {
  margin-bottom: 24px;
}
.title { font-size: 28px; font-weight: 700; color: #111827; margin-bottom: 4px; }
.subtitle { font-size: 18px; color: #9ca3af; font-weight: 500; }

.login-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.08);
  padding: 30px;
  position: relative;
  border: 1px solid #f3f4f6;
  min-height: 400px;
  display: flex;
  flex-direction: column;
}

/* Corner Mark */
.corner-mark {
  position: absolute;
  top: 0;
  right: 0;
  width: 60px;
  height: 60px;
  cursor: pointer;
  z-index: 20;
  overflow: hidden;
  border-top-right-radius: 16px;
}

.corner-mark-bg {
  position: absolute;
  top: 0;
  right: 0;
  width: 0;
  height: 0;
  border-style: solid;
  border-width: 0 60px 60px 0;
  border-color: transparent #f3f4f6 transparent transparent;
  transition: all 0.3s;
}
.corner-mark:hover .corner-mark-bg {
  border-color: transparent #e5e7eb transparent transparent;
}

.corner-icon {
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 20px;
  color: #18a058;
  z-index: 21;
}

.corner-tooltip {
  position: absolute;
  top: 10px;
  right: 50px;
  background: white;
  padding: 4px 12px;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  font-size: 12px;
  color: #18a058;
  white-space: nowrap;
  pointer-events: none;
  opacity: 1;
  transform: translateX(0);
  transition: all 0.3s;
  border: 1px solid #e5e7eb;
}
.corner-tooltip::after {
  content: '';
  position: absolute;
  right: -4px;
  top: 50%;
  transform: translateY(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: white;
  border-right: 1px solid #e5e7eb;
  border-top: 1px solid #e5e7eb;
}

/* QR Login View */
.qr-login-view {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 20px;
}
.qr-title {
  font-size: 18px;
  font-weight: 600;
  color: #18a058;
  margin-bottom: 24px;
}
.qrcode-container {
  width: 180px;
  height: 180px;
  border: 1px solid #e5e7eb;
  padding: 8px;
  border-radius: 8px;
  margin-bottom: 30px;
}
.qrcode-image { width: 100%; height: 100%; }

.other-methods {
  width: 100%;
  margin-top: auto;
  border-top: 1px solid #f3f4f6;
  padding-top: 20px;
  text-align: center;
}
.divider-text {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 12px;
  position: relative;
  display: inline-block;
  background: white;
  padding: 0 10px;
  top: -28px;
}
.method-icons {
  display: flex;
  justify-content: center;
  margin-top: -10px;
}
.method-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s;
}
.wechat-active {
  background: #f0fdf4;
  color: #18a058;
  font-size: 20px;
}
.wechat-active:hover {
  background: #dcfce7;
}

/* Form Login View */
.form-login-view {
  flex: 1;
  padding-top: 10px;
}

:deep(.n-tabs-nav) {
  margin-bottom: 20px;
}
:deep(.n-tabs-tab) {
  font-weight: 500;
  font-size: 16px;
}

.input-label-row { margin-bottom: 6px; }
.input-label { font-size: 13px; color: #6b7280; }
.input-group { margin-bottom: 16px; position: relative; }
.error-message { color: #ef4444; font-size: 12px; margin-top: 4px; position: absolute; bottom: -18px; }

.custom-input { border-radius: 6px; }
.code-input-wrapper { display: flex; gap: 10px; }
.get-code-btn { width: 110px; }

.options-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  width: 100%;
}

.login-button {
  height: 44px;
  font-size: 16px;
  border-radius: 6px;
  margin-top: 10px;
  background-color: #18a058;
}

.agreement-text {
  margin-top: 20px;
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
}

.register-prompt {
  text-align: center;
  margin-top: 20px;
}

.copyright {
  margin-top: auto;
  font-size: 12px;
  color: #9ca3af;
  text-align: left;
}

/* Right Panel */
.right-panel {
  width: 50%;
  position: relative;
  background: linear-gradient(135deg, #e0f2fe 0%, #f0f9ff 100%);
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
  overflow: hidden;
}

.brand-bg-image {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -60%);
  width: 80%;
  height: 60%;
  z-index: 1;
}

.brand-text-content {
  position: relative;
  z-index: 2;
  text-align: center;
  margin-bottom: 80px;
}

.brand-slogan {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 12px;
}

.brand-sub-slogan {
  font-size: 16px;
  color: #6b7280;
  letter-spacing: 1px;
}

@media (max-width: 1024px) {
  .right-panel { display: none; }
  .left-panel { width: 100%; padding: 20px; }
  .login-card-wrapper { max-width: 400px; }
}
</style>
