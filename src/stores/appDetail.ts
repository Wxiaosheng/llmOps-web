// 应用详情页状态管理
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type {
  AppDetail,
  CapabilityConfig,
  ChatMessage,
  DetailTab,
  ModelOption,
} from '@/types/app-detail'
import { getMockApp, genId, mockModels, streamMockReply } from '@/mock/app-detail'

export const useAppDetailStore = defineStore('appDetail', () => {
  /** 当前应用详情 */
  const app = ref<AppDetail | null>(null)
  /** 模型列表 */
  const models = ref<ModelOption[]>(mockModels)
  /** 调试对话消息 */
  const messages = ref<ChatMessage[]>([])
  /** 当前激活的 tab */
  const activeTab = ref<DetailTab>('orchestration')
  /** 加载态 */
  const loading = ref(false)
  /** 是否正在生成回复 */
  const generating = ref(false)

  /** 当前系统提示词内容 */
  const systemPromptContent = computed(() => app.value?.systemPrompt.content ?? '')
  /** 当前选中的模型 */
  const currentModel = computed(() =>
    models.value.find((m) => m.value === app.value?.modelId) ?? models.value[0],
  )

  // 停止流式输出的句柄
  let stopFn: (() => void) | null = null

  /** 加载应用详情 */
  async function loadApp(id: string) {
    loading.value = true
    try {
      // mock：直接同步返回；真实接入替换为请求
      app.value = getMockApp(id)
      messages.value = []
    } finally {
      loading.value = false
    }
  }

  /** 切换模型 */
  function updateModel(modelId: string) {
    if (!app.value) return
    app.value.modelId = modelId
  }

  /** 保存系统提示词（实时生效） */
  function saveSystemPrompt(content: string) {
    if (!app.value) return
    app.value.systemPrompt = {
      content,
      updatedAt: nowStr(),
    }
  }

  /** 更新能力配置（局部 patch） */
  function updateCapability(patch: Partial<CapabilityConfig>) {
    if (!app.value) return
    app.value.capability = { ...app.value.capability, ...patch }
  }

  /** 发送一条用户消息，并触发流式回复 */
  function sendMessage(text: string) {
    if (!app.value || !text.trim() || generating.value) return
    const input = text.trim()

    messages.value.push({
      id: genId(),
      role: 'user',
      content: input,
      ts: nowStr(),
    })

    // 占位的 assistant 消息，流式追加
    const assistantMsg: ChatMessage = {
      id: genId(),
      role: 'assistant',
      content: '',
      streaming: true,
      ts: nowStr(),
    }
    messages.value.push(assistantMsg)
    generating.value = true

    stopFn = streamMockReply({
      input,
      systemPrompt: systemPromptContent.value,
      model: currentModel.value?.label ?? app.value.modelId,
      onChunk: (chunk) => {
        assistantMsg.content += chunk
      },
      onDone: () => {
        assistantMsg.streaming = false
        generating.value = false
        stopFn = null
      },
    })
  }

  /** 停止生成 */
  function stopGenerating() {
    if (stopFn) {
      stopFn()
      stopFn = null
    }
    generating.value = false
    // 将最后一条正在生成的消息标记完成
    const last = messages.value[messages.value.length - 1]
    if (last && last.streaming) last.streaming = false
  }

  /** 清空对话 */
  function clearMessages() {
    stopGenerating()
    messages.value = []
  }

  /** 更新发布配置 */
  function updateRelease(patch: Partial<AppDetail['release']>) {
    if (!app.value) return
    app.value.release = { ...app.value.release, ...patch }
  }

  return {
    // state
    app,
    models,
    messages,
    activeTab,
    loading,
    generating,
    // getters
    systemPromptContent,
    currentModel,
    // actions
    loadApp,
    updateModel,
    saveSystemPrompt,
    updateCapability,
    sendMessage,
    stopGenerating,
    clearMessages,
    updateRelease,
  }
})

/** 当前时间字符串（展示用） */
function nowStr(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}
