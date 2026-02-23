import { createWebHistory, createRouter } from "vue-router";
import HomeView from "./views/HomeView.vue";

const routes = [
  {
    path: "/",
    component: HomeView,
  },
  {
    path: "/cart",
    component: () => import("@/views/CartView.vue"),
  },
  {
    path: "/about",
    component: () => import("@/views/AboutView.vue"),
  },
  {
    path: "/product/:id",
    component: () => import("@/views/ProductDetailsView.vue"),
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
