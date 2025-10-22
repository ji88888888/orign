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
    { path: '/proDetail', component: Prodetail },
    { path: '/pay', component: Pay },
    { path: '/myOrder', component: MyOrder }
  ]
})

export default router
