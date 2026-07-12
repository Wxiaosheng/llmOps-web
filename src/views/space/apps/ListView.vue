<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import type { TableColumnData } from '@arco-design/web-vue'

const router = useRouter()

interface AppItem {
  id: string
  name: string
  description: string
  status: 'running' | 'stopped'
  createdAt: string
}

// 占位数据，后续接入接口
const apps = ref<AppItem[]>([
  { id: '1', name: '客服助手', description: '基于大模型的智能客服应用', status: 'running', createdAt: '2026-06-01 10:00' },
  { id: '2', name: '文档问答', description: '企业知识库问答应用', status: 'stopped', createdAt: '2026-06-15 14:30' },
  { id: '3', name: '代码助手', description: '辅助编码与代码审查', status: 'running', createdAt: '2026-07-01 09:15' },
])

const columns: TableColumnData[] = [
  { title: '应用名称', dataIndex: 'name' },
  { title: '描述', dataIndex: 'description' },
  { title: '状态', slotName: 'status' },
  { title: '创建时间', dataIndex: 'createdAt' },
  { title: '操作', slotName: 'operations' },
]

const goDetail = (id: string) => {
  router.push({ name: 'space-apps-detail', params: { id } })
}
</script>

<template>
  <a-card title="应用列表">
    <template #extra>
      <a-space>
        <a-input-search placeholder="搜索应用名称" allow-clear style="width: 220px" />
        <a-button type="primary">新建应用</a-button>
      </a-space>
    </template>

    <a-table :columns="columns" :data="apps" :pagination="false" row-key="id">
      <template #status="{ record }">
        <a-tag :color="record.status === 'running' ? 'green' : 'red'">
          {{ record.status === 'running' ? '运行中' : '已停止' }}
        </a-tag>
      </template>
      <template #operations="{ record }">
        <a-button type="text" @click="goDetail(record.id)">查看详情</a-button>
      </template>
    </a-table>
  </a-card>
</template>
