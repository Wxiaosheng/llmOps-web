// 应用详情页 mock 数据与模拟流式回复
// 后续接入真实接口时，仅需替换本文件中的函数实现即可
import type { AppDetail, ModelOption } from '@/types/app-detail'

/** 可调试的模型列表（占位） */
export const mockModels: ModelOption[] = [
  { value: 'gpt-4o', label: 'GPT-4o', provider: 'OpenAI', contextWindow: 128000 },
  { value: 'gpt-4o-mini', label: 'GPT-4o mini', provider: 'OpenAI', contextWindow: 128000 },
  { value: 'claude-3-5-sonnet', label: 'Claude 3.5 Sonnet', provider: 'Anthropic', contextWindow: 200000 },
  { value: 'claude-3-haiku', label: 'Claude 3 Haiku', provider: 'Anthropic', contextWindow: 200000 },
  { value: 'glm-4', label: 'GLM-4', provider: '智谱', contextWindow: 128000 },
  { value: 'glm-4-flash', label: 'GLM-4 Flash', provider: '智谱', contextWindow: 128000 },
  { value: 'deepseek-chat', label: 'DeepSeek Chat', provider: 'DeepSeek', contextWindow: 64000 },
]

/** 默认系统提示词（markdown） */
const DEFAULT_SYSTEM_PROMPT = `# 角色设定
你是一个专业、友好的智能助手，致力于帮助用户解决问题。

## 行为准则
- 回答准确、简洁、有条理
- 遇到不确定的问题，主动澄清而非臆测
- 使用 markdown 结构化输出

## 输出风格
1. 重要结论前置
2. 复杂内容使用列表或表格
3. 代码示例使用代码块包裹
`

/** 根据 id 生成 mock 应用详情 */
export function getMockApp(id: string): AppDetail {
  return {
    id,
    name: '客服助手',
    desc: '基于大模型的智能客服应用，支持多轮对话与知识库问答',
    status: 'running',
    createdAt: '2026-06-01 10:00',
    modelId: 'gpt-4o',
    systemPrompt: {
      content: DEFAULT_SYSTEM_PROMPT,
      updatedAt: '2026-07-20 10:32',
    },
    capability: {
      enableMemory: true,
      enableExtension: true,
      extensions: [
        { id: 'ext-search', name: '联网搜索', desc: '允许模型联网检索最新信息', enabled: true },
        { id: 'ext-knowledge', name: '知识库', desc: '接入企业知识库进行问答', enabled: true },
        { id: 'ext-code', name: '代码解释器', desc: '执行代码并返回结果', enabled: false },
      ],
      temperature: 0.7,
      maxTokens: 2048,
      topP: 0.9,
      contextWindow: 128000,
      opening: '你好！我是客服助手，有什么可以帮你的吗？',
    },
    release: {
      status: 'published',
      apiEndpoint: `https://api.llmops.example.com/v1/apps/${id}/chat`,
      version: 'v1.2.0',
      notes: '优化了系统提示词，新增联网搜索扩展',
    },
    statistics: {
      overview: {
        totalCalls: 12860,
        todayCalls: 326,
        tokenUsage: 4823100,
        avgLatencyMs: 1820,
      },
      trend: [
        { date: '07-14', calls: 280 },
        { date: '07-15', calls: 312 },
        { date: '07-16', calls: 268 },
        { date: '07-17', calls: 350 },
        { date: '07-18', calls: 402 },
        { date: '07-19', calls: 388 },
        { date: '07-20', calls: 326 },
      ],
    },
  }
}

/** 生成唯一 id */
export function genId(): string {
  // 避免使用 Math.random()/Date.now() 在受限环境下的兼容问题，使用自增 + 时间戳
  return `msg-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`
}

/** 流式回复参数 */
export interface StreamMockReplyOptions {
  /** 用户输入 */
  input: string
  /** 当前系统提示词（用于体现配置生效） */
  systemPrompt: string
  /** 当前模型 */
  model: string
  /** 每收到一段文本时的回调 */
  onChunk: (chunk: string) => void
  /** 完成回调 */
  onDone: () => void
  /** 速度：每个分片的字符数，默认 2 */
  chunkSize?: number
  /** 速度：分片间隔（ms），默认 30 */
  interval?: number
}

/**
 * 模拟大模型流式回复
 * 返回一个 stop 函数，调用即可中断输出
 */
export function streamMockReply(opts: StreamMockReplyOptions): () => void {
  const { onChunk, onDone, chunkSize = 2, interval = 30 } = opts
  const fullText = buildMockReply(opts)
  let index = 0
  let stopped = false
  let timer: ReturnType<typeof setInterval> | null = null

  // 首个分片稍作延迟，模拟首字延迟
  const startTimer = setTimeout(() => {
    timer = setInterval(() => {
      if (stopped) return
      if (index >= fullText.length) {
        finish()
        return
      }
      const next = fullText.slice(index, index + chunkSize)
      index += chunkSize
      onChunk(next)
    }, interval)
  }, 280)

  function finish() {
    if (timer) clearInterval(timer)
    timer = null
    if (!stopped) onDone()
  }

  return () => {
    stopped = true
    clearTimeout(startTimer)
    if (timer) clearInterval(timer)
    timer = null
    onDone()
  }
}

/** 构造一段 mock 回复（markdown） */
function buildMockReply(opts: StreamMockReplyOptions): string {
  const { input, systemPrompt, model } = opts
  const promptSummary = systemPrompt
    .replace(/[#>*`-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 40)

  return `收到你的输入：「${input}」

当前使用模型 **${model}**，已加载系统提示词（摘要：${promptSummary || '无'}）。

## 回复
这是一个模拟的流式回复，用于演示预览调试效果。在你的输入基础上，我会：

1. 理解你的意图
2. 结合应用配置（系统提示词、能力开关等）组织回答
3. 以 markdown 结构化输出

> 提示：修改左侧系统提示词并保存后，再次发送消息即可看到新的系统提示词生效。`
}
