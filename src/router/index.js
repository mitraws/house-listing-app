import { createRouter, createWebHistory } from "vue-router";
import HousesView from "@/views/HousesView.vue";
import HouseDetailsView from "@/views/HouseDetailsView.vue";
import CreateHouseView from "@/views/CreateHouseView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "houses",
      component: HousesView,
    },
    {
      path: "/houses/:id",
      name: "house-details",
      component: HouseDetailsView,
      props: true,
    },
    {
      path: "/create",
      name: "create-house",
      component: CreateHouseView,
    },
    {
      path: "/about",
      name: "about",
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import("../views/AboutView.vue"),
    },
  ],
});

export default router;
