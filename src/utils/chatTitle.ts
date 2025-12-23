/**
 * 对话标题生成工具函数
 * Requirements: 8.3
 */

// 标题最大长度
export const MAX_TITLE_LENGTH = 20

/**
 * 根据消息内容生成对话标题
 * 使用消息内容的前20个字符作为标题
 * 如果内容超过20个字符，截取前20个字符
 * 如果内容不超过20个字符，使用完整内容
 *
 * @param messageContent 消息内容
 * @returns 生成的对话标题
 */
export function generateChatTitle(messageContent: string): string {
  if (!messageContent) {
    return 'New Chat'
  }

  // 去除首尾空白字符
  const trimmed = messageContent.trim()

  if (!trimmed) {
    return 'New Chat'
  }

  // 截取前20个字符
  if (trimmed.length <= MAX_TITLE_LENGTH) {
    return trimmed
  }

  return trimmed.substring(0, MAX_TITLE_LENGTH)
}

/**
 * 检查标题是否为默认标题
 * @param title 标题
 * @returns 是否为默认标题
 */
export function isDefaultTitle(title: string): boolean {
  return title === 'New Chat'
}
