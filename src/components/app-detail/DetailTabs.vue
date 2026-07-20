<script setup lang="ts">
// 详情页 tab 切换：编排 / 发布配置 / 统计分析
import { computed } from 'vue'
import { useAppDetailStore } from '@/stores/appDetail'
import type { DetailTab } from '@/types/app-detail'

const store = useAppDetailStore()

const tabs: { key: DetailTab; label: string }[] = [
  { key: 'orchestration', label: '编排' },
  { key: 'release', label: '发布配置' },
  { key: 'statistics', label: '统计分析' },
]

const activeKey = computed({
  get: () => store.activeTab,
  set: (val: DetailTab) => {
    store.activeTab = val
  },
})
</script>

<template>
  <div class="detail-tabs">
    <div
      v-for="tab in tabs"
      :key="tab.key"
      class="detail-tabs__item"
      :class="{ 'detail-tabs__item--active': activeKey === tab.key }"
      @click="activeKey = tab.key"
    >
      {{ tab.label }}
    </div>
  </div>
</template>

<style scoped>
.detail-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 0 16px;
  background: var(--color-bg-2);
  border-bottom: 1px solid var(--color-border-2);
}

.detail-tabs__item {
  position: relative;
  padding: 10px 14px;
  font-size: 14px;
  color: var(--color-text-2);
  cursor: pointer;
  user-select: none;
  transition: color 0.2s;
}

.detail-tabs__item:hover {
  color: var(--color-text-1);
}

.detail-tabs__item--active {
  color: rgb(var(--primary-6));
  font-weight: 500;
}

.detail-tabs__item--active::after {
  content: '';
  position: absolute;
  left: 14px;
  right: 14px;
  bottom: -1px;
  height: 2px;
  background: rgb(var(--primary-6));
  border-radius: 2px;
}
</style>
