// 模块增强：为 vue-router 的 RouteMeta 增加 activeMenu 字段。
// 注意：本文件需为「模块」（通过 export {} 标记），declare module 才是增强而非覆盖。
export {}

declare module 'vue-router' {
  interface RouteMeta {
    /** 当前路由在菜单中高亮的菜单项 key（用于详情页等非菜单页高亮所属列表 / 分组） */
    activeMenu?: string
    /** 是否全屏铺满内容区（去掉 BaseLayout 的默认 padding，用于详情等编辑型页面） */
    fullBleed?: boolean
    /** 是否隐藏左侧菜单栏（用于详情等需要更大编辑区域的全屏页面） */
    hideSider?: boolean
  }
}
