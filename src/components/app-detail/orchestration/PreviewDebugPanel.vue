<script setup lang="ts">
// 右栏：预览与调试，支持与模型对话、流式输出、停止/清空
import { computed, nextTick, ref, watch } from 'vue'
import { useAppDetailStore } from '@/stores/appDetail'
import { renderMarkdown } from '@/utils/markdown'
import type { ChatMessage } from '@/types/app-detail'

const store = useAppDetailStore()

const input = ref('')
const listRef = ref<HTMLElement | null>(null)

const messages = computed(() => store.messages)
const generating = computed(() => store.generating)
const currentModel = computed(() => store.currentModel?.label ?? '--')

/** 渲染消息内容：助手走 markdown，用户原样 */
const renderContent = (msg: ChatMessage) =>
  msg.role === 'assistant' ? renderMarkdown(msg.content) : escapeHtml(msg.content)

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const scrollToBottom = () => {
  nextTick(() => {
    const el = listRef.value
    if (el) el.scrollTop = el.scrollHeight
  })
}

watch(
  () => messages.value.length,
  () => scrollToBottom(),
)
// 流式输出时持续滚动到底部
watch(
  () => messages.value.map((m) => m.content).join(''),
  () => scrollToBottom(),
)

const send = () => {
  const text = input.value
  if (!text.trim() || generating.value) return
  store.sendMessage(text)
  input.value = ''
}

const stop = () => store.stopGenerating()

const clear = () => store.clearMessages()

const onTextareaKeydown = (e: KeyboardEvent) => {
  // Enter 发送，Shift+Enter 换行
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    send()
  }
}
</script>

<template>
  <div class="preview-panel">
    <!-- 头部 -->
    <div class="preview-panel__header">
      <div class="preview-panel__title">
        <span>预览与调试</span>
        <a-tag size="small" color="arcoblue">{{ currentModel }}</a-tag>
      </div>
      <a-button size="small" type="text" @click="clear">
        <template #icon><icon-delete /></template>
        清空
      </a-button>
    </div>

    <!-- 消息列表 -->
    <div ref="listRef" class="preview-panel__list">
      <a-empty
        v-if="messages.length === 0"
        class="preview-panel__empty"
        description="发送消息开始与模型对话"
      />
      <div
        v-for="msg in messages"
        :key="msg.id"
        class="preview-msg"
        :class="`preview-msg--${msg.role}`"
      >
        <div class="preview-msg__avatar">
          <a-avatar :size="28" :style="msg.role === 'user' ? { background: 'rgb(var(--primary-6))' } : { background: 'var(--color-fill-3)' }">
            {{ msg.role === 'user' ? '我' : 'AI' }}
          </a-avatar>
        </div>
        <div class="preview-msg__main">
          <div
            class="markdown-body preview-msg__bubble"
            :class="{ 'preview-msg__bubble--streaming': msg.streaming }"
            v-html="renderContent(msg)"
          />
        </div>
      </div>
    </div>

    <!-- 输入区 -->
    <div class="preview-panel__footer">
      <div class="preview-panel__input-wrap">
        <a-textarea
          v-model="input"
          class="preview-panel__input"
          :auto-size="{ minRows: 1, maxRows: 6 }"
          placeholder="输入消息，Enter 发送，Shift+Enter 换行"
          :disabled="generating"
          @keydown="onTextareaKeydown"
        />
        <a-button
          v-if="!generating"
          type="primary"
          shape="circle"
          class="preview-panel__send"
          :disabled="!input.trim()"
          @click="send"
        >
          <template #icon><icon-send /></template>
        </a-button>
        <a-button
          v-else
          type="outline"
          shape="circle"
          class="preview-panel__send"
          @click="stop"
        >
          <template #icon><icon-pause /></template>
        </a-button>
      </div>
      <div class="preview-panel__footer-tip">
        调试基于左侧系统提示词与中间能力配置，修改后自动保存、即时生效
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-bg-2);
}

.preview-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border-2);
}

.preview-panel__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
}

.preview-panel__list {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.preview-panel__empty {
  margin: auto;
}

.preview-msg {
  display: flex;
  gap: 10px;
  align-items: flex-start;
}

.preview-msg--user {
  flex-direction: row-reverse;
}

.preview-msg__avatar {
  flex-shrink: 0;
}

.preview-msg__main {
  min-width: 0;
  max-width: calc(100% - 50px);
  display: flex;
  flex-direction: column;
}

.preview-msg--user .preview-msg__main {
  align-items: flex-end;
}

.preview-msg__bubble {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
  line-height: 1.7;
  word-break: break-word;
  background: var(--color-fill-2);
  color: var(--color-text-1);
}

.preview-msg--user .preview-msg__bubble {
  background: rgb(var(--primary-6));
  color: #fff;
}

.preview-msg__bubble--streaming::after {
  content: '▍';
  display: inline-block;
  margin-left: 1px;
  animation: blink 1s steps(2) infinite;
}

.preview-msg--user .preview-msg__bubble--streaming::after {
  color: #fff;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.preview-panel__footer {
  border-top: 1px solid var(--color-border-2);
  padding: 12px 16px;
}

.preview-panel__input-wrap {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 8px;
}

.preview-panel__input {
  flex: 1;
  resize: none;
}

.preview-panel__send {
  flex-shrink: 0;
  margin-bottom: 2px;
}

.preview-panel__footer-tip {
  margin-top: 8px;
  font-size: 12px;
  color: var(--color-text-3);
  text-align: center;
}

/* markdown 渲染样式（气泡内） */
.markdown-body :deep(h1),
.markdown-body :deep(h2),
.markdown-body :deep(h3) { font-size: 14px; font-weight: 600; margin: 6px 0 4px; }
.markdown-body :deep(p) { margin: 4px 0; }
.markdown-body :deep(ul),
.markdown-body :deep(ol) { padding-left: 18px; margin: 4px 0; }
.markdown-body :deep(li) { margin: 2px 0; }
.markdown-body :deep(code) {
  background: rgba(0, 0, 0, 0.1);
  padding: 1px 4px;
  border-radius: 3px;
  font-size: 13px;
}
.markdown-body :deep(pre) {
  background: rgba(0, 0, 0, 0.15);
  padding: 8px 10px;
  border-radius: 4px;
  overflow: auto;
  margin: 6px 0;
}
.markdown-body :deep(pre code) { background: transparent; padding: 0; }
.markdown-body :deep(blockquote) {
  border-left: 3px solid currentColor;
  opacity: 0.8;
  padding-left: 10px;
  margin: 6px 0;
}
</style>
