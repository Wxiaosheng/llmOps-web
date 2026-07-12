<script setup lang="ts">
// 顶部布局：左侧系统信息（icon / name），右侧用户信息
// 占位实现，后续接入系统配置与用户状态即可

// 系统名称占位：后续可改为从配置 / store 读取
const systemName = 'LLMOps'
</script>

<template>
  <a-layout-header class="app-header">
    <!-- 左侧：系统相关信息（icon / name） -->
    <div class="app-header__brand">
      <div class="app-header__logo" />
      <span class="app-header__title">{{ systemName }}</span>
    </div>

    <!-- 右侧：用户相关信息 -->
    <div class="app-header__user">
      <!-- 用户信息占位：后续接入头像 / 昵称 / 下拉菜单 -->
      <a-avatar :size="28">U</a-avatar>
    </div>
  </a-layout-header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 56px;
  padding: 0 20px;
  background: var(--color-bg-2);
  border-bottom: 1px solid var(--color-border-2);
}

.app-header__brand {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-header__logo {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: rgb(var(--primary-6));
}

.app-header__title {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-text-1);
}
</style>
