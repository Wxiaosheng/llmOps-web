// 模块增强：为 vue-router 的 RouteMeta 增加 activeMenu 字段。
// 注意：本文件需为「模块」（通过 export {} 标记），declare module 才是增强而非覆盖。
export {}

declare module 'vue-router' {
  interface RouteMeta {
    /** 当前路由在菜单中高亮的菜单项 key（用于详情页等非菜单页高亮所属列表 / 分组） */
    activeMenu?: string
  }
}
