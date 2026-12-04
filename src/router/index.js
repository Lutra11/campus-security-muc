import { createRouter, createWebHashHistory } from 'vue-router'

// 页面按路由拆包，只有访问对应模块时才下载其 JavaScript 和关联资源。
// 全部三维页面已迁移至 three.js 卫星场景，无需按需加载 Cesium 运行库。
const login = () => import(/* webpackChunkName: "login" */ '@/views/login/login.vue')
const home = () => import(/* webpackChunkName: "home" */ '@/views/home_main.vue')
const risk = () => import(/* webpackChunkName: "risk" */ '@/views/main_win/risk_judge/risk_judge.vue')
const default_main = () => import(/* webpackChunkName: "campus-main" */ '@/views/main_win/default_main/default_main.vue')
const spatial = () => import(/* webpackChunkName: "spatial" */ '@/views/main_win/spatial_analysis/spatial_analysis.vue')
const personnel = () => import(/* webpackChunkName: "personnel" */ '@/views/main_win/personnel_matters/personnel_matters.vue')
const statistics = () => import(/* webpackChunkName: "statistics" */ '@/views/main_win/new_accident_statistics/new_accident_statistics.vue')
const opinion = () => import(/* webpackChunkName: "opinion" */ '@/views/main_win/new_public_opinion/new_public_opinion.vue')
const routes = [
  //正式
  //登陆界面
  { path: '/', redirect: 'login' },
  { path: '/login', component: login },

  //主界面
  {
    path: '/home', component: home,
    children: [
      //六个附属主界面引入
      { path: 'risk', component: risk, name: "risk" },
      { path: 'spatial', component: spatial, name: "spatial" },
      { path: 'main', component: default_main, name: "main" },
      { path: 'personnel', component: personnel, name: "personnel" },
      { path: 'statistics', component: statistics, name: 'statistics' },
      { path: 'opinion', component: opinion, name: 'opinion' },
    ]
  },
]

//历史模式
const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
