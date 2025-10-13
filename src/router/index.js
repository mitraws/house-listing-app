import CreateHouseView from "@/views/CreateHouseView.vue";
import EditHouseView from "@/views/EditHouseView.vue";
import HouseDetailsView from "@/views/HouseDetailsView.vue";
import HousesView from "@/views/HousesView.vue";
import { createRouter, createWebHistory } from "vue-router";
import { useHouseStore } from "@/stores/houseStore";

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
      beforeEnter: async (to, from, next) => {
        const houseStore = useHouseStore();
        await houseStore.fetchHouseById(to.params.id);
        next();
      },
    },
    {
      path: "/houses/:id/edit",
      name: "edit-house",
      component: EditHouseView,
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
      component: () => import("../views/AboutView.vue"),
    },
  ],
});

export default router;
