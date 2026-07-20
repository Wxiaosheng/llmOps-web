<script setup lang="ts">
// 中栏：应用能力配置（记忆 / 扩展 / 模型参数 / 开场白），实时写回 store
import { computed } from 'vue'
import { useAppDetailStore } from '@/stores/appDetail'

const store = useAppDetailStore()

const capability = computed(() => store.app?.capability)

const onMemoryChange = (val: boolean | string | number) => {
  store.updateCapability({ enableMemory: Boolean(val) })
}

const onExtensionToggle = (val: boolean | string | number) => {
  store.updateCapability({ enableExtension: Boolean(val) })
}

const onExtensionItemToggle = (id: string, val: boolean | string | number) => {
  if (!capability.value) return
  const extensions = capability.value.extensions.map((e) =>
    e.id === id ? { ...e, enabled: Boolean(val) } : e,
  )
  store.updateCapability({ extensions })
}

const onTemperatureChange = (val: number | [number, number]) => {
  store.updateCapability({ temperature: Array.isArray(val) ? val[0] : val })
}

const onTopPChange = (val: number | [number, number]) => {
  store.updateCapability({ topP: Array.isArray(val) ? val[0] : val })
}

const onMaxTokensChange = (val: number | undefined) => {
  if (val === undefined) return
  store.updateCapability({ maxTokens: val })
}

const onContextWindowChange = (val: number | undefined) => {
  if (val === undefined) return
  store.updateCapability({ contextWindow: val })
}

const onOpeningInput = (val: string) => {
  store.updateCapability({ opening: val })
}
</script>

<template>
  <div v-if="capability" class="cap-panel">
    <div class="cap-panel__header">
      <span class="cap-panel__title">能力配置</span>
      <span class="cap-panel__desc">配置应用的扩展、记忆与模型参数，变更实时生效</span>
    </div>

    <div class="cap-panel__body">
      <!-- 记忆 -->
      <a-card class="cap-section" :bordered="false">
        <template #title>
          <span class="cap-section__title">对话记忆</span>
        </template>
        <a-switch :model-value="capability.enableMemory" @change="onMemoryChange" />
        <span class="cap-section__hint">开启后，模型可记住当前会话的上下文</span>
      </a-card>

      <!-- 扩展 -->
      <a-card class="cap-section" :bordered="false">
        <template #title>
          <div class="cap-section__title-row">
            <span class="cap-section__title">扩展能力</span>
            <a-switch :model-value="capability.enableExtension" @change="onExtensionToggle" />
          </div>
        </template>
        <div class="cap-extensions">
          <div
            v-for="ext in capability.extensions"
            :key="ext.id"
            class="cap-extension"
            :class="{ 'cap-extension--disabled': !capability.enableExtension }"
          >
            <div class="cap-extension__info">
              <span class="cap-extension__name">{{ ext.name }}</span>
              <span class="cap-extension__desc">{{ ext.desc }}</span>
            </div>
            <a-switch
              :model-value="ext.enabled"
              :disabled="!capability.enableExtension"
              @change="(val) => onExtensionItemToggle(ext.id, val)"
            />
          </div>
        </div>
      </a-card>

      <!-- 模型参数 -->
      <a-card class="cap-section" :bordered="false">
        <template #title>
          <span class="cap-section__title">模型参数</span>
        </template>
        <a-form :model="capability" layout="vertical" :auto-label-width="true">
          <a-form-item label="温度 Temperature">
            <div class="cap-slider">
              <a-slider
                :model-value="capability.temperature"
                :min="0"
                :max="1"
                :step="0.1"
                :style="{ flex: 1 }"
                @change="onTemperatureChange"
              />
              <span class="cap-slider__value">{{ capability.temperature.toFixed(1) }}</span>
            </div>
          </a-form-item>
          <a-form-item label="Top P">
            <div class="cap-slider">
              <a-slider
                :model-value="capability.topP"
                :min="0"
                :max="1"
                :step="0.1"
                :style="{ flex: 1 }"
                @change="onTopPChange"
              />
              <span class="cap-slider__value">{{ capability.topP.toFixed(1) }}</span>
            </div>
          </a-form-item>
          <a-form-item label="最大 Token">
            <a-input-number
              :model-value="capability.maxTokens"
              :min="1"
              :max="32768"
              :step="256"
              mode="button"
              @change="onMaxTokensChange"
            />
          </a-form-item>
          <a-form-item label="上下文窗口">
            <a-input-number
              :model-value="capability.contextWindow"
              :min="512"
              :max="1000000"
              :step="1024"
              mode="button"
              @change="onContextWindowChange"
            />
          </a-form-item>
        </a-form>
      </a-card>

      <!-- 开场白 -->
      <a-card class="cap-section" :bordered="false">
        <template #title>
          <span class="cap-section__title">开场白</span>
        </template>
        <a-textarea
          :model-value="capability.opening"
          :auto-size="{ minRows: 2, maxRows: 6 }"
          placeholder="设置应用的首条欢迎语"
          allow-clear
          @input="onOpeningInput"
        />
      </a-card>
    </div>
  </div>
</template>

<style scoped>
.cap-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: var(--color-bg-2);
}

.cap-panel__header {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border-2);
}

.cap-panel__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
}

.cap-panel__desc {
  font-size: 12px;
  color: var(--color-text-3);
}

.cap-panel__body {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cap-section {
  background: var(--color-fill-1);
}

.cap-section__title {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-1);
}

.cap-section__title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cap-section__hint {
  margin-left: 12px;
  font-size: 12px;
  color: var(--color-text-3);
}

.cap-extensions {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.cap-extension {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px 12px;
  background: var(--color-bg-2);
  border: 1px solid var(--color-border-2);
  border-radius: 6px;
  transition: opacity 0.2s;
}

.cap-extension--disabled {
  opacity: 0.5;
}

.cap-extension__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.cap-extension__name {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-text-1);
}

.cap-extension__desc {
  font-size: 12px;
  color: var(--color-text-3);
}

.cap-slider {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cap-slider__value {
  min-width: 32px;
  text-align: right;
  font-size: 13px;
  color: var(--color-text-2);
  font-variant-numeric: tabular-nums;
}
</style>
