import { createRouter, createWebHistory } from 'vue-router'
import BaseLayout from '@/views/layouts/BaseLayout.vue'
import BlankLayout from '@/views/layouts/BlankLayout.vue'
import { isLogin } from '@/utils/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: BaseLayout,
      children: [
        {
          path: 'space/apps',
          name: 'space-apps-list',
          component: () => import('@/views/space/apps/ListView.vue'),
        }
      ]
    },
    {
      path: '/',
      component: BlankLayout,
      children: [
        {
          path: 'auth/login',
          name: 'auth-login',
          component: () => import('@/views/auth/LoginView.vue'),
        }
      ]
    },
  ],
})

router.beforeEach(async (to, from) => {
  // TODO 还未实现登陆功能
  if (!isLogin() && to.name !== "auth-login") {
    return { path: '/auth/login' }
  }

  console.log('to: ', to)
  console.log('from: ', from)
})

export default router
