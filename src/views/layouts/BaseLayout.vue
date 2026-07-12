<script setup lang="ts">
// 整体页面骨架：
// - 顶部：AppHeader（左系统信息 / 右用户信息）
// - 下方：左侧 AppSider（菜单） + 右侧 a-layout-content（内容区域）
import AppHeader from '@/components/layout/AppHeader.vue'
import AppSider from '@/components/layout/AppSider.vue'
</script>

<template>
  <a-layout class="base-layout">
    <!-- 顶部 -->
    <AppHeader />

    <a-layout class="base-layout__main">
      <!-- 左侧：菜单 -->
      <AppSider />

      <!-- 右侧：内容区域 -->
      <a-layout-content class="base-layout__content">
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
</style>
