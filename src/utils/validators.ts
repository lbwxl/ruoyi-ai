/**
 * 表单验证工具函数
 */

/**
 * 验证手机号格式
 * 中国大陆手机号：11位数字，以1开头，第二位为3-9
 */
export function validatePhone(phone: string): boolean {
  if (!phone || typeof phone !== 'string') {
    return false
  }
  const phoneRegex = /^1[3-9]\d{9}$/
  return phoneRegex.test(phone)
}

/**
 * 验证密码复杂度
 * 要求：至少8位，包含数字和字母
 */
export function validatePassword(password: string): boolean {
  if (!password || typeof password !== 'string') {
    return false
  }
  if (password.length < 8) {
    return false
  }
  // 必须包含数字
  const hasNumber = /\d/.test(password)
  // 必须包含字母
  const hasLetter = /[a-zA-Z]/.test(password)
  return hasNumber && hasLetter
}

/**
 * 验证两次密码是否一致
 */
export function validatePasswordMatch(password: string, confirmPassword: string): boolean {
  if (!password || !confirmPassword) {
    return false
  }
  return password === confirmPassword
}

/**
 * 验证验证码格式
 * 6位数字
 */
export function validateSmsCode(code: string): boolean {
  if (!code || typeof code !== 'string') {
    return false
  }
  const codeRegex = /^\d{6}$/
  return codeRegex.test(code)
}

/**
 * 验证邮箱格式
 */
export function validateEmail(email: string): boolean {
  if (!email || typeof email !== 'string') {
    return false
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * 验证用户名格式
 * 4-20位字符，支持字母、数字、下划线
 */
export function validateUsername(username: string): boolean {
  if (!username || typeof username !== 'string') {
    return false
  }
  const usernameRegex = /^[a-zA-Z0-9_]{4,20}$/
  return usernameRegex.test(username)
}

/**
 * 获取密码强度
 * 返回 0-4 的数字，数字越大密码越强
 */
export function getPasswordStrength(password: string): number {
  if (!password) return 0

  let strength = 0

  // 长度检查
  if (password.length >= 8) strength++
  if (password.length >= 12) strength++

  // 包含数字
  if (/\d/.test(password)) strength++

  // 包含字母
  if (/[a-zA-Z]/.test(password)) strength++

  // 包含特殊字符
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++

  return Math.min(strength, 4)
}
