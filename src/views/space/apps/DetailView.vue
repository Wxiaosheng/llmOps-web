<script setup lang="ts">
// 应用详情页：顶部 header + tabs + 内容区域
// - 编排：左（系统提示词）/ 中（能力配置）/ 右（预览调试）三栏
// - 发布配置 / 统计分析：各自独立内容
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useAppDetailStore } from '@/stores/appDetail'
import DetailHeader from '@/components/app-detail/DetailHeader.vue'
import DetailTabs from '@/components/app-detail/DetailTabs.vue'
import SystemPromptPanel from '@/components/app-detail/orchestration/SystemPromptPanel.vue'
import CapabilityConfigPanel from '@/components/app-detail/orchestration/CapabilityConfigPanel.vue'
import PreviewDebugPanel from '@/components/app-detail/orchestration/PreviewDebugPanel.vue'
import ReleaseConfigPane from '@/components/app-detail/release/ReleaseConfigPane.vue'
import StatisticsPane from '@/components/app-detail/stats/StatisticsPane.vue'

const route = useRoute()
const store = useAppDetailStore()

const appId = computed(() => String(route.params.id ?? ''))
const activeTab = computed(() => store.activeTab)
const app = computed(() => store.app)

onMounted(() => {
  if (appId.value) store.loadApp(appId.value)
})
</script>

<template>
  <div class="app-detail">
    <DetailHeader />
    <DetailTabs />

    <div class="app-detail__content">
      <!-- 编排：三栏 -->
      <div v-if="activeTab === 'orchestration'" class="app-detail__orchestration">
        <div class="app-detail__col app-detail__col--left">
          <SystemPromptPanel />
        </div>
        <div class="app-detail__col app-detail__col--center">
          <CapabilityConfigPanel />
        </div>
        <div class="app-detail__col app-detail__col--right">
          <PreviewDebugPanel />
        </div>
      </div>

      <!-- 发布配置 -->
      <ReleaseConfigPane v-else-if="activeTab === 'release'" />

      <!-- 统计分析 -->
      <StatisticsPane v-else-if="activeTab === 'statistics'" />

      <!-- 加载占位 -->
      <div v-if="!app" class="app-detail__loading">
        <a-spin />
      </div>
    </div>
  </div>
</template>

<style scoped>
.app-detail {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.app-detail__content {
  flex: 1;
  min-height: 0;
  position: relative;
}

.app-detail__orchestration {
  display: flex;
  height: 100%;
  width: 100%;
}

.app-detail__col {
  height: 100%;
  min-width: 0;
  overflow: hidden;
  border-right: 1px solid var(--color-border-2);
}

.app-detail__col:last-child {
  border-right: none;
}

.app-detail__col--left {
  /* 系统提示词编辑器：固定舒适宽度，避免随窗口变宽导致单行过长 */
  flex: 0 0 480px;
}

.app-detail__col--center {
  /* 能力配置：作为主区域吸收剩余空间 */
  flex: 1 1 0;
}

.app-detail__col--right {
  flex: 0 0 420px;
}

.app-detail__loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
