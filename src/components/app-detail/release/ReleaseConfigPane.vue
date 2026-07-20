<script setup lang="ts">
// 发布配置 tab：发布状态、API 地址、版本、发布说明（基础实现）
import { computed, ref } from 'vue'
import { Message } from '@arco-design/web-vue'
import { useAppDetailStore } from '@/stores/appDetail'

const store = useAppDetailStore()
const release = computed(() => store.app?.release)

const notesDraft = ref('')

// 初始化发布说明草稿
const ensureDraft = () => {
  if (!notesDraft.value && release.value) notesDraft.value = release.value.notes
}

const togglePublish = () => {
  if (!release.value) return
  const next = release.value.status === 'published' ? 'unpublished' : 'published'
  store.updateRelease({ status: next })
  Message.success(next === 'published' ? '已发布' : '已取消发布')
}

const copyEndpoint = async () => {
  if (!release.value) return
  try {
    await navigator.clipboard.writeText(release.value.apiEndpoint)
    Message.success('已复制 API 地址')
  } catch {
    Message.error('复制失败，请手动复制')
  }
}

const saveNotes = () => {
  store.updateRelease({ notes: notesDraft.value })
  Message.success('发布说明已保存')
}
</script>

<template>
  <div v-if="release" class="release-pane" @mouseenter="ensureDraft">
    <div class="release-pane__inner">
      <!-- 发布状态 -->
      <a-card class="release-card">
        <template #title>发布状态</template>
        <div class="release-status">
          <div class="release-status__info">
            <a-tag :color="release.status === 'published' ? 'green' : 'gray'" size="large">
              {{ release.status === 'published' ? '已发布' : '未发布' }}
            </a-tag>
            <span class="release-status__version">当前版本：{{ release.version }}</span>
          </div>
          <a-button
            :type="release.status === 'published' ? 'outline' : 'primary'"
            :status="release.status === 'published' ? 'danger' : 'normal'"
            @click="togglePublish"
          >
            {{ release.status === 'published' ? '取消发布' : '发布应用' }}
          </a-button>
        </div>
      </a-card>

      <!-- API 访问 -->
      <a-card class="release-card">
        <template #title>API 访问</template>
        <a-form :model="release" layout="vertical">
          <a-form-item label="接口地址">
            <a-input-group style="width: 100%">
              <a-input :model-value="release.apiEndpoint" readonly />
              <a-button type="primary" @click="copyEndpoint">
                <template #icon><icon-copy /></template>
                复制
              </a-button>
            </a-input-group>
          </a-form-item>
          <a-form-item label="请求方式">
            <a-input model-value="POST" readonly style="width: 160px" />
          </a-form-item>
        </a-form>
      </a-card>

      <!-- 发布说明 -->
      <a-card class="release-card">
        <template #title>发布说明</template>
        <template #extra>
          <a-button size="small" type="primary" @click="saveNotes">保存</a-button>
        </template>
        <a-textarea
          v-model="notesDraft"
          :auto-size="{ minRows: 4, maxRows: 10 }"
          placeholder="记录本次发布的变更内容"
          allow-clear
        />
      </a-card>
    </div>
  </div>
</template>

<style scoped>
.release-pane {
  height: 100%;
  overflow: auto;
  padding: 16px;
  background: var(--color-fill-2);
}

.release-pane__inner {
  max-width: 880px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.release-status {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.release-status__info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.release-status__version {
  font-size: 13px;
  color: var(--color-text-3);
}
</style>
