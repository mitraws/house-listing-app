import CreateHouseView from "@/views/CreateHouseView.vue";
import EditHouseView from "@/views/EditHouseView.vue";
import HouseDetailsView from "@/views/HouseDetailsView.vue";
import HousesView from "@/views/HousesView.vue";
import { createRouter, createWebHistory } from "vue-router";
import { useHouseStore } from "@/stores/houseStore";

const houseDataGuard = async (to, from, next) => {
  const houseStore = useHouseStore();
  houseStore.isLoadingRoute = true;
  try {
    if (to.params.id) {
      await houseStore.fetchHouseById(to.params.id);
    } else {
      await houseStore.fetchHouses();
    }
  } finally {
    houseStore.isLoadingRoute = false;
  }
  next();
};

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "houses",
      component: HousesView,
      beforeEnter: houseDataGuard,
    },
    {
      path: "/houses/:id",
      name: "house-details",
      component: HouseDetailsView,
      props: true,
      beforeEnter: houseDataGuard,
    },
    {
      path: "/houses/:id/edit",
      name: "edit-house",
      component: EditHouseView,
      props: true,
      beforeEnter: houseDataGuard,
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
