import Vue from "vue";
import App from "./App.vue";
import store from "../store.js";

import { BootstrapVue, IconsPlugin } from "bootstrap-vue";
import VueRouter from "vue-router";
import router from "./routes.js";
import VueSweetalert2 from 'vue-sweetalert2';

import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-vue/dist/bootstrap-vue.css";

Vue.config.productionTip = false;

Vue.use(VueRouter);
Vue.use(BootstrapVue);
Vue.use(IconsPlugin);
Vue.use(VueSweetalert2);

new Vue({
  store,
  render: (h) => h(App),
  router
}).$mount("#app");
