import Vue from "vue";
import Router from "vue-router";
import Home from "./pages/Home.vue";
import Orders from "./pages/Orders.vue";
import ShoppingCard from "./pages/ShoppingCard.vue";
import Register from "./pages/Register.vue";
import UserProfile from "./pages/UserProfile.vue";
import Login from "./pages/Login.vue";

Vue.use(Router);

const routes = [
  { path: "/", redirect: "/login" },
  {
    path: "/login",
    component: Login,
    name: "התחברות",
  },
  { path: "/register", component: Register, name: "יצירת משתמש" },
  { path: "/home", component: Home, name: "דף הבית" },
  { path: "/orders", component: Orders, name: "היסטוריית הזמנות" },
  { path: "/shoppingCard", component: ShoppingCard, name: "סל הקניות" },
  { path: "/userProfile", component: UserProfile, name: "פרופיל משתמש" },
];

const router = new Router({
  mode: "history",
  routes,
});



export default router;
