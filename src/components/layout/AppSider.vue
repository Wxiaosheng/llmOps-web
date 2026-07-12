<script setup lang="ts">
// 左侧菜单：分组 + 子项占位，后续可按路由 / 权限动态生成
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

interface MenuItem {
  key: string
  label: string
}
interface MenuGroup {
  key: string
  label: string
  children: MenuItem[]
}

const route = useRoute()
const router = useRouter()

const collapsed = ref(false)

// 菜单配置：分组 key / 子项 key 与路由 name 对齐
const menuConfig: MenuGroup[] = [
  {
    key: 'space-apps',
    label: '应用',
    children: [{ key: 'space-apps-list', label: '应用列表' }],
  },
]

// 当前选中项：优先取路由 meta.activeMenu（详情页等非菜单页高亮所属列表）
const activeKey = computed(() => String(route.meta.activeMenu ?? route.name ?? ''))

const selectedKeys = computed(() => [activeKey.value])

// 展开的分组：初始化为当前选中项所属分组
const openKeys = ref<string[]>(
  menuConfig
    .filter((g) => g.children.some((c) => c.key === activeKey.value))
    .map((g) => g.key),
)

// 路由变化时，自动展开当前选中项所属分组（保留用户已展开的其它分组）
watch(activeKey, (key) => {
  const parents = menuConfig
    .filter((g) => g.children.some((c) => c.key === key))
    .map((g) => g.key)
  openKeys.value = Array.from(new Set([...openKeys.value, ...parents]))
})

const onMenuItemClick = (key: string | number) => {
  router.push({ name: String(key) })
}
</script>

<template>
  <a-layout-sider
    v-model:collapsed="collapsed"
    :width="220"
    :collapsible="true"
  >
    <a-menu
      v-model:open-keys="openKeys"
      :selected-keys="selectedKeys"
      :style="{ width: '100%' }"
      @menu-item-click="onMenuItemClick"
    >
      <a-sub-menu v-for="group in menuConfig" :key="group.key">
        <template #title>{{ group.label }}</template>
        <a-menu-item v-for="item in group.children" :key="item.key">
          {{ item.label }}
        </a-menu-item>
      </a-sub-menu>
    </a-menu>
  </a-layout-sider>
</template>
