import request from '@/utils/request/req'

// 登录响应类型
export interface LoginResponse {
  token: string
  user: UserInfo
  passwordExpired?: boolean
}

// 用户信息类型
export interface UserInfo {
  id: string
  nickname: string
  avatar: string
  phone: string
}

// 微信二维码响应类型
export interface WeChatQRCodeResponse {
  qrCodeUrl: string
  ticket: string
  expireSeconds: number
}

/**
 * 获取微信登录二维码
 */
export function getWeChatQRCode(): Promise<WeChatQRCodeResponse> {
  return request.get('/auth/wechat/qrcode')
}

/**
 * 轮询微信扫码状态
 */
export function checkWeChatScanStatus(ticket: string): Promise<LoginResponse | null> {
  return request.get('/auth/wechat/check', { params: { ticket } })
}

/**
 * 发送短信验证码
 * @param phone 手机号
 * @param type 类型：login-登录，reset-重置密码
 */
export function sendSmsCode(phone: string, type: 'login' | 'reset'): Promise<any> {
  // 根据用户提供的后端接口路径 http://127.0.0.1:6039/resource/sms/code 修改
  // 这里的 request 基础路径可能已经配置了 /dev-api 或类似的，所以这里写相对路径
  return request.get('/resource/sms/code', { params: { phonenumber: phone, type } })
}

/**
 * 手机验证码登录
 */
export function loginByPhone(phone: string, code: string): Promise<LoginResponse> {
  return request.post('/auth/login/phone', { phone, code })
}

/**
 * 账号密码登录
 */
export function loginByAccount(
  account: string,
  password: string,
  remember: boolean
): Promise<LoginResponse> {
  return request.post('/auth/login/account', { account, password, remember })
}

/**
 * 重置密码
 */
export function resetPassword(
  phone: string,
  code: string,
  newPassword: string
): Promise<void> {
  return request.post('/auth/password/reset', { phone, code, newPassword })
}

/**
 * 更新过期密码
 */
export function updateExpiredPassword(
  oldPassword: string,
  newPassword: string
): Promise<LoginResponse> {
  return request.post('/auth/password/update-expired', { oldPassword, newPassword })
}

/**
 * 退出登录
 */
export function logout(): Promise<void> {
  return request.post('/auth/logout')
}

/**
 * 刷新 Token
 */
export function refreshToken(): Promise<{ token: string }> {
  return request.post('/auth/token/refresh')
}
