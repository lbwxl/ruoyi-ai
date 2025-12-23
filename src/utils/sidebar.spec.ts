import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import * as fc from 'fast-check'
import {
  shouldSidebarCollapse,
  saveSidebarState,
  loadSidebarState,
  getSidebarWidth,
  filterHistoryByKeyword,
  groupHistoryByTime,
  RESPONSIVE_BREAKPOINT,
  SIDEBAR_STORAGE_KEY,
} from './sidebar'

/**
 * **Feature: 用户端改版, Property 1: 响应式侧边栏收起**
 * *对于任意* 浏览器窗口宽度 w，当 w < 768px 时，侧边栏应自动收起（collapsed = true）；
 * 当 w >= 768px 时，侧边栏状态应保持用户设置
 * **Validates: Requirements 3.4**
 */
describe('shouldSidebarCollapse - 响应式侧边栏收起属性测试', () => {
  it('窗口宽度小于768px时，侧边栏应自动收起', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 1, max: RESPONSIVE_BREAKPOINT - 1 }),
        fc.boolean(),
        (windowWidth, userPreference) => {
          const result = shouldSidebarCollapse(windowWidth, userPreference)
          // 无论用户偏好如何，窗口宽度小于断点时都应该收起
          expect(result).toBe(true)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('窗口宽度大于等于768px时，侧边栏状态应保持用户设置', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: RESPONSIVE_BREAKPOINT, max: 3840 }),
        fc.boolean(),
        (windowWidth, userPreference) => {
          const result = shouldSidebarCollapse(windowWidth, userPreference)
          // 窗口宽度大于等于断点时，应保持用户设置
          expect(result).toBe(userPreference)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('窗口宽度大于等于768px且无用户偏好时，默认展开', () => {
    fc.assert(
      fc.property(
        fc.integer({ min: RESPONSIVE_BREAKPOINT, max: 3840 }),
        (windowWidth) => {
          const result = shouldSidebarCollapse(windowWidth, undefined)
          // 无用户偏好时默认展开（不收起）
          expect(result).toBe(false)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('边界值测试：767px应收起，768px应保持用户设置', () => {
    // 767px 应该收起
    expect(shouldSidebarCollapse(767, false)).toBe(true)
    expect(shouldSidebarCollapse(767, true)).toBe(true)

    // 768px 应该保持用户设置
    expect(shouldSidebarCollapse(768, false)).toBe(false)
    expect(shouldSidebarCollapse(768, true)).toBe(true)
  })
})

/**
 * **Feature: 用户端改版, Property 2: 侧边栏状态持久化**
 * *对于任意* 侧边栏状态变更操作，变更后的状态应与从本地存储读取的状态一致
 * **Validates: Requirements 3.5**
 */
describe('侧边栏状态持久化 - 属性测试', () => {
  beforeEach(() => {
    // 清理本地存储
    localStorage.removeItem(SIDEBAR_STORAGE_KEY)
  })

  afterEach(() => {
    // 清理本地存储
    localStorage.removeItem(SIDEBAR_STORAGE_KEY)
  })

  it('保存后读取的状态应与保存的状态一致', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (collapsed) => {
          // 保存状态
          saveSidebarState(collapsed)
          // 读取状态
          const loaded = loadSidebarState()
          // 验证一致性
          expect(loaded).toBe(collapsed)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('多次保存后读取的状态应为最后一次保存的状态', () => {
    fc.assert(
      fc.property(
        fc.array(fc.boolean(), { minLength: 1, maxLength: 10 }),
        (states) => {
          // 依次保存所有状态
          for (const state of states) {
            saveSidebarState(state)
          }
          // 读取状态
          const loaded = loadSidebarState()
          // 应该是最后一次保存的状态
          expect(loaded).toBe(states[states.length - 1])
        }
      ),
      { numRuns: 100 }
    )
  })

  it('未保存过状态时读取应返回null', () => {
    const loaded = loadSidebarState()
    expect(loaded).toBe(null)
  })
})

/**
 * 侧边栏宽度测试
 */
describe('getSidebarWidth - 侧边栏宽度', () => {
  it('收起时宽度为60px', () => {
    expect(getSidebarWidth(true)).toBe(60)
  })

  it('展开时宽度为200px', () => {
    expect(getSidebarWidth(false)).toBe(200)
  })

  it('宽度值始终为正数', () => {
    fc.assert(
      fc.property(
        fc.boolean(),
        (collapsed) => {
          const width = getSidebarWidth(collapsed)
          expect(width).toBeGreaterThan(0)
        }
      ),
      { numRuns: 100 }
    )
  })
})


/**
 * **Feature: 用户端改版, Property 4: 搜索过滤正确性**
 * *对于任意* 搜索关键词和对话历史列表，搜索结果中的每条记录的标题都应包含该关键词（不区分大小写）
 * **Validates: Requirements 9.4**
 */
describe('filterHistoryByKeyword - 搜索过滤正确性属性测试', () => {
  // 生成历史记录的 arbitrary
  const historyArbitrary = fc.record({
    uuid: fc.integer({ min: 1000000000000, max: 9999999999999 }),
    title: fc.string({ minLength: 1, maxLength: 50 }),
    isEdit: fc.boolean(),
  })

  const historyListArbitrary = fc.array(historyArbitrary, { minLength: 0, maxLength: 20 })

  it('搜索结果中的每条记录的标题都应包含关键词（不区分大小写）', () => {
    fc.assert(
      fc.property(
        historyListArbitrary,
        fc.string({ minLength: 1, maxLength: 20 }),
        (historyList, keyword) => {
          const results = filterHistoryByKeyword(historyList as Chat.History[], keyword)
          const lowerKeyword = keyword.toLowerCase().trim()

          // 验证每条结果的标题都包含关键词
          for (const item of results) {
            expect(item.title.toLowerCase()).toContain(lowerKeyword)
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  it('搜索结果应是原列表的子集', () => {
    fc.assert(
      fc.property(
        historyListArbitrary,
        fc.string({ minLength: 0, maxLength: 20 }),
        (historyList, keyword) => {
          const results = filterHistoryByKeyword(historyList as Chat.History[], keyword)

          // 结果数量不应超过原列表
          expect(results.length).toBeLessThanOrEqual(historyList.length)

          // 结果中的每条记录都应在原列表中
          for (const item of results) {
            expect(historyList.some(h => h.uuid === item.uuid)).toBe(true)
          }
        }
      ),
      { numRuns: 100 }
    )
  })

  it('空关键词应返回完整列表', () => {
    fc.assert(
      fc.property(
        historyListArbitrary,
        fc.constantFrom('', '  ', '\t', '\n'),
        (historyList, emptyKeyword) => {
          const results = filterHistoryByKeyword(historyList as Chat.History[], emptyKeyword)
          expect(results.length).toBe(historyList.length)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('搜索应不区分大小写', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 10 }),
        (baseKeyword) => {
          const title = `Test ${baseKeyword} Chat`
          const historyList: Chat.History[] = [
            { uuid: Date.now(), title, isEdit: false },
          ]

          // 使用不同大小写的关键词搜索
          const lowerResults = filterHistoryByKeyword(historyList, baseKeyword.toLowerCase())
          const upperResults = filterHistoryByKeyword(historyList, baseKeyword.toUpperCase())
          const mixedResults = filterHistoryByKeyword(historyList, baseKeyword)

          // 结果应该一致
          expect(lowerResults.length).toBe(upperResults.length)
          expect(lowerResults.length).toBe(mixedResults.length)
        }
      ),
      { numRuns: 100 }
    )
  })
})

/**
 * groupHistoryByTime - 历史记录分组测试
 */
describe('groupHistoryByTime - 历史记录分组', () => {
  it('空列表应返回空分组', () => {
    const result = groupHistoryByTime([])
    expect(result).toEqual([])
  })

  it('分组结果中的所有记录数量应等于原列表数量', () => {
    const historyArbitrary = fc.record({
      uuid: fc.integer({ min: Date.now() - 30 * 24 * 60 * 60 * 1000, max: Date.now() }),
      title: fc.string({ minLength: 1, maxLength: 50 }),
      isEdit: fc.boolean(),
    })

    fc.assert(
      fc.property(
        fc.array(historyArbitrary, { minLength: 1, maxLength: 20 }),
        (historyList) => {
          const groups = groupHistoryByTime(historyList as Chat.History[])
          const totalItems = groups.reduce((sum, group) => sum + group.items.length, 0)
          expect(totalItems).toBe(historyList.length)
        }
      ),
      { numRuns: 100 }
    )
  })

  it('分组标签应为预定义的时间标签', () => {
    const validLabels = ['今天', '昨天', '本周', '本月', '更早']

    const historyArbitrary = fc.record({
      uuid: fc.integer({ min: Date.now() - 60 * 24 * 60 * 60 * 1000, max: Date.now() }),
      title: fc.string({ minLength: 1, maxLength: 50 }),
      isEdit: fc.boolean(),
    })

    fc.assert(
      fc.property(
        fc.array(historyArbitrary, { minLength: 1, maxLength: 20 }),
        (historyList) => {
          const groups = groupHistoryByTime(historyList as Chat.History[])
          for (const group of groups) {
            expect(validLabels).toContain(group.label)
          }
        }
      ),
      { numRuns: 100 }
    )
  })
})
