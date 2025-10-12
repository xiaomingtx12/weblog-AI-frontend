import '@/assets/main.css'
import 'animate.css';
import { createApp } from 'vue'
import App from '@/App.vue'
// 导入路由
import router from '@/router'
import '@/permission'
import 'nprogress/nprogress.css'
// 引入全局状态管理 Pinia
import pinia from '@/stores'


// 导入 Element Plus 图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 图片点击放大
import 'viewerjs/dist/viewer.css'
import VueViewer from 'v-viewer'
// 导入 element-plus 暗黑 css
import 'element-plus/theme-chalk/dark/css-vars.css'

const app = createApp(App)

app.use(VueViewer)
// 应用路由
app.use(router)


// 应用 Pinia
app.use(pinia)


// 引入图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.mount('#app')