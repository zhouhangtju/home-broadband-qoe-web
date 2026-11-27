import Vue from 'vue'
import VueRouter from 'vue-router'
import { menuList } from "@/config/menu"

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import(/* webpackChunkName: "about" */ '@/views/login')
  },
  // {
  //   path: '/',
  //   name: 'home',
  //   component: () => import(/* webpackChunkName: "about" */ '@/views/network-quality-statistics')
  // },
  {
    path: '/',
    name: 'layout',
    component:()=>import('@/views/layout'),
    redirect:"/"+menuList[0].code,
    children:[
      ...menuList.map(item => ({
        path:`/${item.code}`,
        name:item.code,
        component:() => import(`@/views/page/${item.code}/index.vue`)
      }))
      // {
      //   path:"/network-quality-statistics",
      //   name:"network-quality-statistics",
      //   component: () => import(/* webpackChunkName: "network-quality-statistics" */ '@/views/page/network-quality-statistics')
      // },
      // {
      //   path:"/satisfaction",
      //   name:"satisfaction",
      //   component: () => import(/* webpackChunkName: "satisfaction" */ '@/views/page/satisfaction')
      // },
      // {
      //   path:"/network-quality-predict",
      //   name:"network-quality-predict",
      //   component: () => import(/* webpackChunkName: "network-quality-predict" */ '@/views/page/network-quality-predict')
      // }
    ]
  },
  {
    path:'/404',
    component:()=>import('@/views/404'),
},
  { path: '*', redirect: "/404" }
]

const router = new VueRouter({
  routes
})

export default router
