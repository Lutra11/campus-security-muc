import { createApp } from 'vue'
//使用第三方字体
import "@/assets/fonts/index.css";
//引入vue的主组件
import App from './App.vue'
import router from './router'
import store from './store'
//导入Element Plus
import ElementPlus from 'element-plus'
//导入Element Plus css
import 'element-plus/dist/index.css'
//导入Element Plus图标组件
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

import vueSeamlessScroll from 'vue-seamless-scroll/src'
import vue3SeamlessScroll from "vue3-seamless-scroll";


import DataVVue3 from '@kjgl77/datav-vue3'


//使用createApp函数创建了Vue应用实例app，它是整个应用的根实例
const app = createApp(App)

//注册Element Plus图标组件
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(store)
app.use(router)
app.use(ElementPlus)

app.use(DataVVue3)

app.use(vueSeamlessScroll)
app.use(vue3SeamlessScroll)
//把vue应用挂在到#app上
app.mount("#app")