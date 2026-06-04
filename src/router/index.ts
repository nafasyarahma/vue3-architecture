import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '@/pages/LoginPage.vue'
import DashboardPage from '@/pages/DashboardPage.vue'
import NotFoundPage from '@/pages/NotFoundPage.vue'

import { authGuard } from './guards/auth.guard'
import { guestGuard } from './guards/guest.guard'
import { permissionGuard } from './guards/permission.guard'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: LoginPage,
      meta: {
        requiresGuest: true,
      },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: {
        requiresGuest: true,
      },
    },
    {
      path: '/dashboard',
      name: 'dashboard',
      component: DashboardPage,
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/:pathMatch(.*)*',
      component: NotFoundPage,
    },
    {
      path: '/admin',
      component: () => import('@/pages/AdminPage.vue'),

      meta: {
        requiresAuth: true,
        role: 'admin',
      },
    },
    {
      path: '/products',
      component: () => import('@/pages/ProductPage.vue'),
    },
  ],
})

router.beforeEach((to) => {
  return authGuard(to) || guestGuard(to) || permissionGuard(to)
})

export default router
