<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const appId = computed(() => String(route.params.id ?? ''))

const goBack = () => {
  router.push({ name: 'space-apps-list' })
}
</script>

<template>
  <a-page-header :title="`应用详情 · ${appId}`" show-back @back="goBack">
    <template #extra>
      <a-button @click="goBack">返回列表</a-button>
    </template>
  </a-page-header>

  <a-card title="基本信息" style="margin-top: 16px">
    <a-descriptions :column="2" bordered>
      <a-descriptions-item label="应用ID">{{ appId }}</a-descriptions-item>
      <a-descriptions-item label="应用名称">--</a-descriptions-item>
      <a-descriptions-item label="状态">--</a-descriptions-item>
      <a-descriptions-item label="创建时间">--</a-descriptions-item>
    </a-descriptions>
  </a-card>
</template>
