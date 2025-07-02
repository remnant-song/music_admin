import Vue from 'vue'
import Router from 'vue-router'
import HomeView from '@/views/HomeView.vue'

Vue.use(Router)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/Login/Register.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/Login/Login.vue'),
    meta: { title: '登录' }
  }
]

const router = new Router({
  mode: 'hash',  // Vue 2 默认可用的路由模式，和 createWebHashHistory 类似
  routes
})

export default router
