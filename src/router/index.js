import store from '@/store'
import Layout from '@/views/layout.vue'
import Cart from '@/views/layout/cart.vue'
import Category from '@/views/layout/category.vue'
import Home from '@/views/layout/home.vue'
import User from '@/views/layout/user.vue'
import Login from '@/views/login.vue'
import MyOrder from '@/views/myOrder.vue'
import Pay from '@/views/pay.vue'
import Prodetail from '@/views/prodetail.vue'
import Search from '@/views/search.vue'
import SearchList from '@/views/searchList.vue'
import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

// const routes = [
// ]

const router = new VueRouter({
  routes: [
    {
      path: '/',
      component: Layout,
      redirect: '/home',
      children: [
        { path: '/home', component: Home },
        { path: '/category', component: Category },
        { path: '/cart', component: Cart },
        { path: '/user', component: User }
      ]
    },
    { path: '/login', component: Login },
    { path: '/search', component: Search },
    { path: '/searchList', component: SearchList },
    { path: '/proDetail/:id?', component: Prodetail },
    { path: '/pay', component: Pay },
    { path: '/myOrder', component: MyOrder }
  ]
})

const authUrls = ['/myorder', '/pay']
router.beforeEach((to, from, next) => {
  // 1. to 往哪里去， 到哪去的路由信息对象
  // 2. from 从哪里来， 从哪来的路由信息对象
  // 3. next() 是否放行
  // 如果next()调用，就是放行
  // next(路径) 拦截到某个路径页面
  const token = store.getters.token
  if (!authUrls.includes(to.path)) {
    next()
    return
  }
  if (token) {
    next()
  } else {
    next('/login')
  }
})

export default router
