<script setup lang="ts">
// 统计分析 tab：概览卡片 + 近 7 天调用趋势（基础实现，纯 div 柱状）
import { computed } from 'vue'
import { useAppDetailStore } from '@/stores/appDetail'

const store = useAppDetailStore()
const statistics = computed(() => store.app?.statistics)

const overviewItems = computed(() => {
  if (!statistics.value) return []
  const o = statistics.value.overview
  return [
    { label: '总调用数', value: o.totalCalls.toLocaleString(), unit: '次' },
    { label: '今日调用', value: o.todayCalls.toLocaleString(), unit: '次' },
    { label: 'Token 消耗', value: o.tokenUsage.toLocaleString(), unit: 'tokens' },
    { label: '平均耗时', value: o.avgLatencyMs.toLocaleString(), unit: 'ms' },
  ]
})

const maxCalls = computed(() =>
  statistics.value ? Math.max(...statistics.value.trend.map((t) => t.calls), 1) : 1,
)
</script>

<template>
  <div v-if="statistics" class="stats-pane">
    <div class="stats-pane__inner">
      <!-- 概览卡片 -->
      <div class="stats-overview">
        <div
          v-for="item in overviewItems"
          :key="item.label"
          class="stats-overview__card"
        >
          <div class="stats-overview__label">{{ item.label }}</div>
          <div class="stats-overview__value">
            {{ item.value }}
            <span class="stats-overview__unit">{{ item.unit }}</span>
          </div>
        </div>
      </div>

      <!-- 趋势图 -->
      <a-card class="stats-trend-card">
        <template #title>近 7 天调用趋势</template>
        <div class="stats-trend">
          <div
            v-for="item in statistics.trend"
            :key="item.date"
            class="stats-trend__item"
          >
            <div class="stats-trend__bar-wrap">
              <div
                class="stats-trend__bar"
                :style="{ height: `${(item.calls / maxCalls) * 100}%` }"
                :title="`${item.date}: ${item.calls} 次`"
              />
            </div>
            <div class="stats-trend__count">{{ item.calls }}</div>
            <div class="stats-trend__date">{{ item.date }}</div>
          </div>
        </div>
      </a-card>
    </div>
  </div>
</template>

<style scoped>
.stats-pane {
  height: 100%;
  overflow: auto;
  padding: 16px;
  background: var(--color-fill-2);
}

.stats-pane__inner {
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.stats-overview {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.stats-overview__card {
  background: var(--color-bg-2);
  border: 1px solid var(--color-border-2);
  border-radius: 8px;
  padding: 18px 20px;
}

.stats-overview__label {
  font-size: 13px;
  color: var(--color-text-3);
}

.stats-overview__value {
  margin-top: 8px;
  font-size: 24px;
  font-weight: 600;
  color: var(--color-text-1);
  font-variant-numeric: tabular-nums;
}

.stats-overview__unit {
  margin-left: 4px;
  font-size: 13px;
  font-weight: 400;
  color: var(--color-text-3);
}

.stats-trend-card {
  background: var(--color-bg-2);
}

.stats-trend {
  display: flex;
  align-items: flex-end;
  justify-content: space-around;
  height: 240px;
  padding-top: 16px;
}

.stats-trend__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  flex: 1;
  height: 100%;
}

.stats-trend__bar-wrap {
  flex: 1;
  width: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  min-height: 0;
}

.stats-trend__bar {
  width: 28px;
  max-width: 60%;
  background: linear-gradient(180deg, rgb(var(--primary-5)), rgb(var(--primary-6)));
  border-radius: 4px 4px 0 0;
  transition: height 0.3s;
  min-height: 2px;
}

.stats-trend__bar:hover {
  filter: brightness(1.05);
}

.stats-trend__count {
  font-size: 12px;
  color: var(--color-text-2);
  font-variant-numeric: tabular-nums;
}

.stats-trend__date {
  font-size: 12px;
  color: var(--color-text-3);
}
</style>
