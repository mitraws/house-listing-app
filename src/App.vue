<template>
  <header class="desktop-header">
    <div class="header-inner">
      <img alt="DTT logo" class="logo" src="@/assets/logo.png" />
      <nav>
        <RouterLink :to="{ name: 'houses' }">Houses</RouterLink>
        <RouterLink :to="{ name: 'about' }">About</RouterLink>
      </nav>
    </div>
  </header>
  <div :class="[{ 'house-details-parent': isHouseDetailsPage }]">
    <router-view />
  </div>

  <div v-if="houseStore.isLoadingRoute" class="loading-overlay">
    <div class="spinner"></div>
  </div>
  <BottomNavBar />
</template>

<script setup>
/**
 * Main application component, handling global layout, navigation, and loading states.
 */
import BottomNavBar from "@/components/BottomNavBar.vue";
import { useHouseStore } from "@/stores/houseStore";
import { computed } from "vue";
import { RouterLink, RouterView, useRoute } from "vue-router";

const houseStore = useHouseStore();

const route = useRoute();
const isHouseDetailsPage = computed(() => route.name === "house-details");
</script>
