<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { NButton, NIcon, NSpin, useMessage } from 'naive-ui'
import { RefreshOutline, QrCodeOutline } from '@vicons/ionicons5'

const emit = defineEmits<{
  (e: 'success', data: any): void
}>()

const message = useMessage()

// 二维码刷新间隔（2分钟）
const QR_REFRESH_INTERVAL = 2 * 60 * 1000

// 微信登录状态
const state = reactive({
  qrCodeUrl: '',
  loading: false,
  expired: false,
  ticket: ''
})

// 定时器
let refreshTimer: number | null = null
let pollTimer: number | null = null

// 获取微信二维码
async function getQRCode() {
  state.loading = true
  state.expired = false
  try {
    // 模拟获取二维码接口
    // const res = await getWeChatQRCode()
    // state.qrCodeUrl = res.qrCodeUrl
    // state.ticket = res.ticket
    state.qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=wechat_login_${Date.now()}`
    state.ticket = `ticket_${Date.now()}`

    // 启动自动刷新定时器
    startRefreshTimer()
    // 启动轮询检查扫码状态
    startPolling()
  } catch (error: any) {
    message.error('获取二维码失败')
    state.expired = true
  } finally {
    state.loading = false
  }
}

// 刷新二维码
function refreshQRCode() {
  stopTimers()
  getQRCode()
}

// 启动自动刷新定时器（2分钟后过期）
function startRefreshTimer() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
  }
  refreshTimer = window.setTimeout(() => {
    state.expired = true
    stopPolling()
  }, QR_REFRESH_INTERVAL)
}

// 启动轮询检查扫码状态
function startPolling() {
  if (pollTimer) {
    clearInterval(pollTimer)
  }
  pollTimer = window.setInterval(async () => {
    if (state.expired) {
      stopPolling()
      return
    }
    try {
      // 检查扫码状态
      // const res = await checkWeChatScanStatus(state.ticket)
      // if (res) {
      //   emit('success', res)
      //   stopTimers()
      // }
    } catch (error) {
      // 忽略轮询错误
    }
  }, 2000)
}

// 停止轮询
function stopPolling() {
  if (pollTimer) {
    clearInterval(pollTimer)
    pollTimer = null
  }
}

// 停止所有定时器
function stopTimers() {
  if (refreshTimer) {
    clearTimeout(refreshTimer)
    refreshTimer = null
  }
  stopPolling()
}

onMounted(() => {
  getQRCode()
})

onUnmounted(() => {
  stopTimers()
})

// 暴露方法供父组件调用
defineExpose({
  refresh: refreshQRCode
})
</script>

<template>
  <div class="wechat-login">
    <div class="qrcode-container">
      <NSpin :show="state.loading">
        <div v-if="state.expired" class="qrcode-expired">
          <p class="expired-text">二维码已过期</p>
          <NButton type="primary" @click="refreshQRCode">
            <template #icon>
              <NIcon :component="RefreshOutline" />
            </template>
            刷新二维码
          </NButton>
        </div>
        <img
          v-else-if="state.qrCodeUrl"
          :src="state.qrCodeUrl"
          alt="微信登录二维码"
          class="qrcode-image"
        />
        <div v-else class="qrcode-placeholder">
          <NIcon :component="QrCodeOutline" size="48" />
        </div>
      </NSpin>
    </div>
    <p class="qrcode-tip">请使用微信扫描二维码登录</p>
    <NButton text type="primary" @click="refreshQRCode" class="refresh-btn">
      <template #icon>
        <NIcon :component="RefreshOutline" />
      </template>
      刷新二维码
    </NButton>
  </div>
</template>

<style scoped>
.wechat-login {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 0;
}

.qrcode-container {
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}

.qrcode-image {
  width: 200px;
  height: 200px;
  border: 1px solid var(--n-border-color);
  border-radius: 8px;
}

.qrcode-placeholder {
  width: 200px;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--n-color-modal-overlay);
  border-radius: 8px;
  border: 1px dashed var(--n-border-color);
  color: var(--n-text-color-3);
}

.qrcode-expired {
  width: 200px;
  height: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: var(--n-color-modal-overlay);
  border-radius: 8px;
  border: 1px dashed var(--n-border-color);
  gap: 16px;
}

.expired-text {
  color: var(--n-text-color-3);
  font-size: 14px;
}

.qrcode-tip {
  font-size: 14px;
  color: var(--n-text-color-3);
  margin-bottom: 8px;
}

.refresh-btn {
  font-size: 14px;
}
</style>
