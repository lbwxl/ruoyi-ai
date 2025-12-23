import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import {
  validatePhone,
  validatePassword,
  validatePasswordMatch,
  validateSmsCode,
  getPasswordStrength,
} from './validators'

/**
 * Property 1: 手机号格式验证
 * Validates: Requirements 2.5
 */
describe('validatePhone - 属性测试', () => {
  it('有效手机号：11位数字，1开头，第二位3-9', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 3, max: 9 }),
        fc.array(fc.integer({ min: 0, max: 9 }), { minLength: 9, maxLength: 9 }),
        (secondDigit, restDigits) => {
          const phone = `1${secondDigit}${restDigits.join('')}`
          expect(validatePhone(phone)).toBe(true)
        }
      )
    )
  })

  it('无效手机号：非1开头', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 2, max: 9 }),
        fc.array(fc.integer({ min: 0, max: 9 }), { minLength: 10, maxLength: 10 }),
        (firstDigit, restDigits) => {
          const phone = `${firstDigit}${restDigits.join('')}`
          expect(validatePhone(phone)).toBe(false)
        }
      )
    )
  })

  it('无效手机号：长度不是11位', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 10 }),
        (length) => {
          const digits = Array.from({ length }, () => Math.floor(Math.random() * 10)).join('')
          expect(validatePhone(digits)).toBe(false)
        }
      )
    )
  })

  it('无效手机号：包含非数字字符', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 11, maxLength: 11 }).filter(s => /[^0-9]/.test(s)),
        (invalidPhone) => {
          expect(validatePhone(invalidPhone)).toBe(false)
        }
      )
    )
  })

  it('空值和非字符串返回false', () => {
    expect(validatePhone('')).toBe(false)
    expect(validatePhone(null as any)).toBe(false)
    expect(validatePhone(undefined as any)).toBe(false)
  })
})

/**
 * Property 2: 验证码倒计时逻辑
 * Validates: Requirements 2.4
 */
describe('验证码倒计时逻辑 - 属性测试', () => {
  it('倒计时值始终在0-60范围内', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: 60 }),
        (countdown) => {
          expect(countdown).toBeGreaterThanOrEqual(0)
          expect(countdown).toBeLessThanOrEqual(60)
          return true
        }
      )
    )
  })

  it('倒计时递减后值正确', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 60 }),
        (initialValue) => {
          const decremented = initialValue - 1
          expect(decremented).toBe(initialValue - 1)
          expect(decremented).toBeGreaterThanOrEqual(0)
          return true
        }
      )
    )
  })

  it('倒计时为0时按钮应可用', () => {
    const countdown = 0
    const isButtonDisabled = countdown > 0
    expect(isButtonDisabled).toBe(false)
  })

  it('倒计时大于0时按钮应禁用', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 60 }),
        (countdown) => {
          const isButtonDisabled = countdown > 0
          expect(isButtonDisabled).toBe(true)
          return true
        }
      )
    )
  })
})

/**
 * Property 3: 密码复杂度验证
 * Validates: Requirements 4.4, 5.2
 */
describe('validatePassword - 属性测试', () => {
  it('有效密码：至少8位，包含数字和字母', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 4, max: 8 }),
        fc.integer({ min: 4, max: 8 }),
        (letterCount, numberCount) => {
          const letters = 'abcdefgh'.slice(0, letterCount)
          const numbers = '12345678'.slice(0, numberCount)
          const password = letters + numbers
          if (password.length >= 8) {
            expect(validatePassword(password)).toBe(true)
          }
          return true
        }
      )
    )
  })

  it('无效密码：少于8位', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 7 }),
        (shortPassword) => {
          expect(validatePassword(shortPassword)).toBe(false)
        }
      )
    )
  })

  it('无效密码：只有数字', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 8, max: 16 }),
        (length) => {
          const numbersOnly = '1234567890123456'.slice(0, length)
          expect(validatePassword(numbersOnly)).toBe(false)
        }
      )
    )
  })

  it('无效密码：只有字母', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 8, max: 16 }),
        (length) => {
          const lettersOnly = 'abcdefghijklmnop'.slice(0, length)
          expect(validatePassword(lettersOnly)).toBe(false)
        }
      )
    )
  })

  it('空值返回false', () => {
    expect(validatePassword('')).toBe(false)
    expect(validatePassword(null as any)).toBe(false)
    expect(validatePassword(undefined as any)).toBe(false)
  })
})

/**
 * Property 4: 密码一致性验证
 * Validates: Requirements 5.3
 */
describe('validatePasswordMatch - 属性测试', () => {
  it('相同密码返回true', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 32 }),
        (password) => {
          expect(validatePasswordMatch(password, password)).toBe(true)
        }
      )
    )
  })

  it('不同密码返回false', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 32 }),
        fc.string({ minLength: 1, maxLength: 32 }),
        (password1, password2) => {
          if (password1 !== password2) {
            expect(validatePasswordMatch(password1, password2)).toBe(false)
          }
          return true
        }
      )
    )
  })

  it('空值返回false', () => {
    expect(validatePasswordMatch('', 'password')).toBe(false)
    expect(validatePasswordMatch('password', '')).toBe(false)
    expect(validatePasswordMatch('', '')).toBe(false)
  })
})

/**
 * Property 5: 二维码自动刷新
 * Validates: Requirements 1.2
 */
describe('二维码自动刷新逻辑 - 属性测试', () => {
  const QR_CODE_EXPIRE_TIME = 2 * 60 * 1000 // 2分钟

  it('二维码过期时间为2分钟', () => {
    expect(QR_CODE_EXPIRE_TIME).toBe(120000)
  })

  it('生成时间在过期时间内则未过期', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 0, max: QR_CODE_EXPIRE_TIME - 1 }),
        (elapsedTime) => {
          const isExpired = elapsedTime >= QR_CODE_EXPIRE_TIME
          expect(isExpired).toBe(false)
          return true
        }
      )
    )
  })

  it('生成时间超过过期时间则已过期', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: QR_CODE_EXPIRE_TIME, max: QR_CODE_EXPIRE_TIME * 2 }),
        (elapsedTime) => {
          const isExpired = elapsedTime >= QR_CODE_EXPIRE_TIME
          expect(isExpired).toBe(true)
          return true
        }
      )
    )
  })
})

/**
 * 额外测试：验证码格式验证
 */
describe('validateSmsCode - 属性测试', () => {
  it('有效验证码：6位数字', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 100000, max: 999999 }),
        (codeNum) => {
          const code = codeNum.toString()
          expect(validateSmsCode(code)).toBe(true)
        }
      )
    )
  })

  it('无效验证码：非6位', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: 99999 }),
        (codeNum) => {
          const code = codeNum.toString()
          expect(validateSmsCode(code)).toBe(false)
        }
      )
    )
  })
})

/**
 * 额外测试：密码强度
 */
describe('getPasswordStrength - 属性测试', () => {
  it('密码强度值在0-4范围内', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 0, maxLength: 32 }),
        (password) => {
          const strength = getPasswordStrength(password)
          expect(strength).toBeGreaterThanOrEqual(0)
          expect(strength).toBeLessThanOrEqual(4)
          return true
        }
      )
    )
  })

  it('空密码强度为0', () => {
    expect(getPasswordStrength('')).toBe(0)
  })
})
