import { describe, it, expect } from 'vitest'
import * as fc from 'fast-check'
import {
  generateChatTitle,
  isDefaultTitle,
  MAX_TITLE_LENGTH,
} from './chatTitle'

/**
 * **Feature: 用户端改版, Property 3: 对话标题生成**
 * *对于任意* 消息内容字符串，生成的对话标题长度应不超过20个字符，
 * 且为消息内容的前缀（或完整内容如果不超过20字符）
 * **Validates: Requirements 8.3**
 */
describe('generateChatTitle - 对话标题生成属性测试', () => {
  it('生成的标题长度应不超过20个字符', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1 }),
        (messageContent) => {
          const title = generateChatTitle(messageContent)
          // 标题长度不超过20个字符
          expect(title.length).toBeLessThanOrEqual(MAX_TITLE_LENGTH)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('生成的标题应为消息内容的前缀', () => {
    fc.assert(
      fc.property(
        // 生成非空且非纯空白的字符串
        fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
        (messageContent) => {
          const title = generateChatTitle(messageContent)
          const trimmed = messageContent.trim()

          // 标题应该是消息内容（去除首尾空白后）的前缀
          if (trimmed.length <= MAX_TITLE_LENGTH) {
            // 内容不超过20字符时，标题应为完整内容
            expect(title).toBe(trimmed)
          } else {
            // 内容超过20字符时，标题应为前20个字符
            expect(title).toBe(trimmed.substring(0, MAX_TITLE_LENGTH))
            expect(trimmed.startsWith(title)).toBe(true)
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  it('内容不超过20字符时，标题应为完整内容', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: MAX_TITLE_LENGTH }).filter(s => s.trim().length > 0),
        (messageContent) => {
          const title = generateChatTitle(messageContent)
          const trimmed = messageContent.trim()

          // 内容不超过20字符时，标题应为完整内容（去除首尾空白）
          expect(title).toBe(trimmed)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('内容超过20字符时，标题应为前20个字符', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: MAX_TITLE_LENGTH + 1 }).filter(s => s.trim().length > MAX_TITLE_LENGTH),
        (messageContent) => {
          const title = generateChatTitle(messageContent)
          const trimmed = messageContent.trim()

          // 标题长度应为20
          expect(title.length).toBe(MAX_TITLE_LENGTH)
          // 标题应为内容的前20个字符
          expect(title).toBe(trimmed.substring(0, MAX_TITLE_LENGTH))
        }
      ),
      { numRuns: 100 }
    )
  })

  it('空字符串或纯空白字符串应返回默认标题', () => {
    // 空字符串
    expect(generateChatTitle('')).toBe('New Chat')

    // 纯空白字符串
    fc.assert(
      fc.property(
        fc.array(fc.constantFrom(' ', '\t', '\n', '\r'), { minLength: 0, maxLength: 20 }),
        (whitespaceChars) => {
          const whitespaceOnly = whitespaceChars.join('')
          const title = generateChatTitle(whitespaceOnly)
          expect(title).toBe('New Chat')
        }
      ),
      { numRuns: 100 }
    )
  })
})

/**
 * isDefaultTitle 测试
 */
describe('isDefaultTitle - 默认标题检测', () => {
  it('应正确识别默认标题', () => {
    expect(isDefaultTitle('New Chat')).toBe(true)
  })

  it('应正确识别非默认标题', () => {
    fc.assert(
      fc.property(
        fc.string().filter(s => s !== 'New Chat'),
        (title) => {
          expect(isDefaultTitle(title)).toBe(false)
        }
      ),
      { numRuns: 100 }
    )
  })
})
