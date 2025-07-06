import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import "./assets/reset.css";
import axios from 'axios'
// 全局挂载
Vue.prototype.$axios = axios

import VueCropper from 'vue-cropper'
Vue.use(VueCropper)


import Element from "element-ui";
import "element-ui/lib/theme-chalk/index.css";
Vue.use(Element);

import Fragment from "vue-fragment";
Vue.use(Fragment.Plugin); //解决导航栏折叠时文字不折叠的问题
Vue.config.productionTip = false

console.log("store =>", store);

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')