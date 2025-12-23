import { get, post } from '@/utils/request'

/**
 * 助手接口类型定义
 */
export interface Assistant {
  id: number
  name: string
  avatar?: string
  description?: string
  category?: string
  systemPrompt?: string
  createdAt?: string
  updatedAt?: string
}

export interface AssistantListParams {
  pageNum?: number
  pageSize?: number
  category?: string
  keyword?: string
}

export interface AssistantListResponse {
  total: number
  rows: Assistant[]
}

/**
 * 获取所有可用助手列表
 */
export function getAssistantList(params?: AssistantListParams): Promise<AssistantListResponse> {
  return get<AssistantListResponse>({
    url: '/assistant/list',
    data: params,
  })
}

/**
 * 获取用户已添加的助手列表
 */
export function getUserAssistants(): Promise<Assistant[]> {
  return get<Assistant[]>({
    url: '/assistant/user',
  })
}

/**
 * 添加助手到用户列表
 */
export function addAssistant(assistantId: number): Promise<void> {
  return post<void>({
    url: '/assistant/add',
    data: { assistantId },
  })
}

/**
 * 从用户列表移除助手
 */
export function removeAssistant(assistantId: number): Promise<void> {
  return post<void>({
    url: '/assistant/remove',
    data: { assistantId },
  })
}

/**
 * 获取助手详情
 */
export function getAssistantDetail(id: number): Promise<Assistant> {
  return get<Assistant>({
    url: `/assistant/${id}`,
  })
}
