<script setup lang="ts">
// 整体页面骨架：
// - 顶部：AppHeader（左系统信息 / 右用户信息）
// - 下方：左侧 AppSider（菜单） + 右侧 a-layout-content（内容区域）
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSider from '@/components/layout/AppSider.vue'

const route = useRoute()
// 详情等编辑型页面通过 meta.fullBleed 全屏铺满，去掉默认 padding
const fullBleed = computed(() => Boolean(route.meta.fullBleed))
// 详情页通过 meta.hideSider 隐藏左侧菜单，让内容区铺满整宽
const hideSider = computed(() => Boolean(route.meta.hideSider))
</script>

<template>
  <a-layout class="base-layout">
    <!-- 顶部 -->
    <AppHeader />

    <a-layout class="base-layout__main">
      <!-- 左侧：菜单（详情页等通过 meta.hideSider 隐藏） -->
      <AppSider v-if="!hideSider" />

      <!-- 右侧：内容区域 -->
      <a-layout-content class="base-layout__content" :class="{ 'base-layout__content--full': fullBleed }">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<style scoped>
.base-layout {
  height: 100vh;
}

.base-layout__main {
  flex: 1;
  min-height: 0;
}

.base-layout__content {
  padding: 16px;
  overflow: auto;
  background: var(--color-fill-2);
}

.base-layout__content--full {
  padding: 0;
  /* 全屏铺满页面由内部视图自行控制高度与滚动 */
  overflow: hidden;
}
</style>
