<script setup lang="ts">
// 应用详情顶部：返回 + 应用名 + 状态 + 模型切换
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAppDetailStore } from '@/stores/appDetail'
import type { AppStatus } from '@/types/app-detail'

const router = useRouter()
const store = useAppDetailStore()

const app = computed(() => store.app)
const models = computed(() => store.models)
const modelValue = computed({
  get: () => app.value?.modelId ?? '',
  set: (val: string) => store.updateModel(val),
})

const statusMap: Record<AppStatus, { label: string; color: string }> = {
  running: { label: '运行中', color: 'green' },
  stopped: { label: '已停止', color: 'red' },
  drafting: { label: '草稿', color: 'gray' },
}

const goBack = () => {
  router.push({ name: 'space-apps-list' })
}
</script>

<template>
  <div class="detail-header">
    <!-- 左侧：返回 + 应用名 + 状态 -->
    <div class="detail-header__left">
      <a-button class="detail-header__back" shape="circle" size="small" @click="goBack">
        <template #icon>
          <icon-left />
        </template>
      </a-button>
      <a-divider direction="vertical" />
      <div class="detail-header__title">
        <span class="detail-header__name">{{ app?.name ?? '应用详情' }}</span>
        <a-tag
          v-if="app"
          size="small"
          :color="statusMap[app.status].color"
        >
          {{ statusMap[app.status].label }}
        </a-tag>
      </div>
    </div>

    <!-- 右侧：模型切换 -->
    <div class="detail-header__right">
      <span class="detail-header__model-label">调试模型</span>
      <a-select
        :model-value="modelValue"
        :style="{ width: '220px' }"
        placeholder="选择模型"
        @change="(val) => store.updateModel(String(val))"
      >
        <a-option
          v-for="m in models"
          :key="m.value"
          :value="m.value"
          :label="m.label"
        >
          <div class="detail-header__model-option">
            <span>{{ m.label }}</span>
            <span v-if="m.provider" class="detail-header__model-provider">{{ m.provider }}</span>
          </div>
        </a-option>
      </a-select>
    </div>
  </div>
</template>

<style scoped>
.detail-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 16px;
  background: var(--color-bg-2);
  border-bottom: 1px solid var(--color-border-2);
}

.detail-header__left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.detail-header__title {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.detail-header__name {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 360px;
}

.detail-header__right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.detail-header__model-label {
  font-size: 13px;
  color: var(--color-text-3);
  white-space: nowrap;
}

.detail-header__model-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.detail-header__model-provider {
  font-size: 12px;
  color: var(--color-text-3);
}
</style>
