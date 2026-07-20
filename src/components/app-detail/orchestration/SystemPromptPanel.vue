<script setup lang="ts">
// 左栏：系统提示词（常驻编辑态，输入即实时生效，前端防抖写回 store）
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useAppDetailStore } from '@/stores/appDetail'

const store = useAppDetailStore()

/** 编辑器本地内容（v-model 绑定，外部加载后同步进来） */
const content = ref(store.systemPromptContent)

// 外部变更（如首次 loadApp）同步到编辑器；用户输入触发的变更不会回灌形成循环
watch(
  () => store.systemPromptContent,
  (val) => {
    if (val !== content.value) content.value = val
  },
)

const charCount = computed(() => content.value.length)
const updatedAt = computed(() => store.app?.systemPrompt.updatedAt ?? '')

/** 防抖写回：停止输入 500ms 后落盘到 store，调试面板即可读到最新提示词 */
const SAVE_DEBOUNCE = 500
let saveTimer: ReturnType<typeof setTimeout> | undefined
function scheduleSave() {
  if (saveTimer) clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    store.saveSystemPrompt(content.value)
    saveTimer = undefined
  }, SAVE_DEBOUNCE)
}

// 卸载前把未落盘的最后一次编辑立即保存，避免丢失
onBeforeUnmount(() => {
  if (saveTimer) {
    clearTimeout(saveTimer)
    store.saveSystemPrompt(content.value)
    saveTimer = undefined
  }
})
</script>

<template>
  <div class="prompt-panel">
    <!-- 头部工具栏 -->
    <div class="prompt-panel__header">
      <div class="prompt-panel__title">
        <span class="prompt-panel__name">系统提示词</span>
        <span class="prompt-panel__hint">输入即自动保存，实时生效</span>
      </div>
      <div class="prompt-panel__meta">
        <span class="prompt-panel__count">{{ charCount }} 字符</span>
        <span class="prompt-panel__updated">最近更新：{{ updatedAt || '--' }}</span>
      </div>
    </div>

    <!-- 编辑区：占满左栏 -->
    <div class="prompt-panel__body">
      <a-textarea
        v-model="content"
        class="prompt-panel__textarea"
        placeholder="请输入系统提示词，支持 markdown 语法"
        @input="scheduleSave"
      />
    </div>
  </div>
</template>

<style scoped>
.prompt-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-bg-2);
}

.prompt-panel__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 16px;
  border-bottom: 1px solid var(--color-border-2);
  flex-shrink: 0;
}

.prompt-panel__title {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.prompt-panel__name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
}

.prompt-panel__hint {
  font-size: 12px;
  color: var(--color-text-3);
}

.prompt-panel__meta {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  font-size: 12px;
  color: var(--color-text-3);
  white-space: nowrap;
}

.prompt-panel__body {
  flex: 1;
  min-height: 0;
  display: flex;
  padding: 12px;
}

/* 让 a-textarea 撑满编辑区高度 */
.prompt-panel__textarea {
  flex: 1;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.prompt-panel__body :deep(.arco-textarea) {
  flex: 1;
  height: 100%;
  min-height: 0;
  resize: none;
  font-family: 'SFMono-Regular', Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
}
</style>
