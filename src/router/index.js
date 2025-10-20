import Layout from '@/views/layout.vue'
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
    { path: '/', component: Layout },
    { path: '/login', component: Login },
    { path: '/search', component: Search },
    { path: '/searchList', component: SearchList },
    { path: '/proDetail', component: Prodetail },
    { path: '/pay', component: Pay },
    { path: '/myOrder', component: MyOrder }
  ]
})

export default router
