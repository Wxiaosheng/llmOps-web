// 应用详情页相关类型定义

/** 应用状态 */
export type AppStatus = 'running' | 'stopped' | 'drafting'

/** 详情页顶部 tab */
export type DetailTab = 'orchestration' | 'release' | 'statistics'

/** 可调试的模型选项 */
export interface ModelOption {
  /** 模型 id，作为 a-select 的 value */
  value: string
  /** 展示名称 */
  label: string
  /** 供应方，用于分组/展示 */
  provider?: string
  /** 上下文窗口大小（token） */
  contextWindow?: number
}

/** 系统提示词配置 */
export interface SystemPromptConfig {
  /** markdown 文本 */
  content: string
  /** 最近更新时间（展示用字符串） */
  updatedAt: string
}

/** 扩展能力项 */
export interface ExtensionItem {
  id: string
  name: string
  desc: string
  enabled: boolean
}

/** 应用能力配置 */
export interface CapabilityConfig {
  /** 是否开启记忆 */
  enableMemory: boolean
  /** 是否开启扩展 */
  enableExtension: boolean
  /** 扩展列表 */
  extensions: ExtensionItem[]
  /** 温度 */
  temperature: number
  /** 最大 token */
  maxTokens: number
  /** top_p */
  topP: number
  /** 上下文窗口 */
  contextWindow: number
  /** 开场白 */
  opening: string
}

/** 对话角色 */
export type ChatRole = 'user' | 'assistant' | 'system'

/** 调试对话消息 */
export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  /** 是否正在流式输出中 */
  streaming?: boolean
  /** 时间戳（展示用字符串） */
  ts: string
}

/** 发布状态 */
export type ReleaseStatus = 'unpublished' | 'published'

/** 发布配置 */
export interface ReleaseConfig {
  status: ReleaseStatus
  /** API 访问地址 */
  apiEndpoint: string
  /** 版本号 */
  version: string
  /** 发布说明 */
  notes: string
}

/** 统计概览 */
export interface StatisticsOverview {
  totalCalls: number
  todayCalls: number
  tokenUsage: number
  avgLatencyMs: number
}

/** 单日统计趋势 */
export interface StatisticsTrendItem {
  date: string
  calls: number
}

/** 统计数据 */
export interface Statistics {
  overview: StatisticsOverview
  trend: StatisticsTrendItem[]
}

/** 应用详情聚合 */
export interface AppDetail {
  id: string
  name: string
  desc: string
  status: AppStatus
  createdAt: string
  /** 当前选用的模型 id */
  modelId: string
  systemPrompt: SystemPromptConfig
  capability: CapabilityConfig
  release: ReleaseConfig
  statistics: Statistics
}
