<template>
  <header class="desktop-header">
    <div class="header-inner">
      <img alt="DTT logo" class="logo" src="@/assets/logo.png" />
      <nav>
        <RouterLink to="/">Houses</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>
  <div class="main-content-wrapper">
    <RouterView />
  </div>

  <div v-if="houseStore.isLoadingRoute" class="loading-overlay">
    <div class="spinner"></div>
  </div>
  <BottomNavBar />
</template>

<script setup>
import BottomNavBar from "@/components/BottomNavBar.vue";
import { useHouseStore } from "@/stores/houseStore";
import { RouterLink, RouterView } from "vue-router";

const houseStore = useHouseStore();
</script>
