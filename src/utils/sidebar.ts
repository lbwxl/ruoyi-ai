/**
 * 侧边栏状态管理工具函数
 */

// 响应式断点：768px
export const RESPONSIVE_BREAKPOINT = 768

// 本地存储键名
export const SIDEBAR_STORAGE_KEY = 'sidebar-collapsed'

/**
 * 根据窗口宽度计算侧边栏是否应该收起
 * 当窗口宽度小于768px时，侧边栏应自动收起
 * @param windowWidth 窗口宽度
 * @param userPreference 用户设置的偏好（可选）
 * @returns 侧边栏是否应该收起
 */
export function shouldSidebarCollapse(windowWidth: number, userPreference?: boolean): boolean {
  // 窗口宽度小于断点时，强制收起
  if (windowWidth < RESPONSIVE_BREAKPOINT) {
    return true
  }
  // 窗口宽度大于等于断点时，保持用户设置
  return userPreference ?? false
}

/**
 * 保存侧边栏状态到本地存储
 * @param collapsed 是否收起
 */
export function saveSidebarState(collapsed: boolean): void {
  try {
    localStorage.setItem(SIDEBAR_STORAGE_KEY, String(collapsed))
  } catch (e) {
    // 本地存储不可用时静默失败
    console.warn('无法保存侧边栏状态到本地存储')
  }
}

/**
 * 从本地存储读取侧边栏状态
 * @returns 侧边栏是否收起，如果没有保存过则返回 null
 */
export function loadSidebarState(): boolean | null {
  try {
    const saved = localStorage.getItem(SIDEBAR_STORAGE_KEY)
    if (saved === null) {
      return null
    }
    return saved === 'true'
  } catch (e) {
    // 本地存储不可用时返回 null
    return null
  }
}

/**
 * 获取侧边栏宽度
 * @param collapsed 是否收起
 * @returns 侧边栏宽度（像素）
 */
export function getSidebarWidth(collapsed: boolean): number {
  return collapsed ? 60 : 200
}

/**
 * 历史记录分组接口
 */
export interface HistoryGroup {
  label: string
  items: Chat.History[]
}

/**
 * 根据关键词过滤历史记录
 * 搜索结果中的每条记录的标题都应包含该关键词（不区分大小写）
 * @param history 历史记录列表
 * @param keyword 搜索关键词
 * @returns 过滤后的历史记录列表
 */
export function filterHistoryByKeyword(history: Chat.History[], keyword: string): Chat.History[] {
  if (!keyword || !keyword.trim()) {
    return history
  }
  const lowerKeyword = keyword.toLowerCase().trim()
  return history.filter(item => item.title.toLowerCase().includes(lowerKeyword))
}

/**
 * 按时间分组历史记录
 * 分组：今天、昨天、本周、本月、更早
 * @param history 历史记录列表
 * @returns 分组后的历史记录
 */
export function groupHistoryByTime(history: Chat.History[]): HistoryGroup[] {
  if (!history || history.length === 0) {
    return []
  }

  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  const weekStart = new Date(today.getTime() - today.getDay() * 24 * 60 * 60 * 1000)
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)

  const groups: Record<string, Chat.History[]> = {
    today: [],
    yesterday: [],
    thisWeek: [],
    thisMonth: [],
    earlier: [],
  }

  // 根据 uuid 作为时间戳进行分组（uuid 是 Date.now() 生成的）
  history.forEach((item) => {
    const itemDate = new Date(item.uuid)
    const itemDay = new Date(itemDate.getFullYear(), itemDate.getMonth(), itemDate.getDate())

    if (itemDay.getTime() >= today.getTime()) {
      groups.today.push(item)
    } else if (itemDay.getTime() >= yesterday.getTime()) {
      groups.yesterday.push(item)
    } else if (itemDay.getTime() >= weekStart.getTime()) {
      groups.thisWeek.push(item)
    } else if (itemDay.getTime() >= monthStart.getTime()) {
      groups.thisMonth.push(item)
    } else {
      groups.earlier.push(item)
    }
  })

  const result: HistoryGroup[] = []

  if (groups.today.length > 0) {
    result.push({ label: '今天', items: groups.today })
  }
  if (groups.yesterday.length > 0) {
    result.push({ label: '昨天', items: groups.yesterday })
  }
  if (groups.thisWeek.length > 0) {
    result.push({ label: '本周', items: groups.thisWeek })
  }
  if (groups.thisMonth.length > 0) {
    result.push({ label: '本月', items: groups.thisMonth })
  }
  if (groups.earlier.length > 0) {
    result.push({ label: '更早', items: groups.earlier })
  }

  return result
}
