<script setup>
import { RouterLink, RouterView } from "vue-router";
import { useHouseStore } from "@/stores/houseStore";

const houseStore = useHouseStore();
</script>

<template>
  <header>
    <div class="header-inner">
      <img alt="DTT logo" class="logo" src="@/assets/logo.png" />
      <nav>
        <RouterLink to="/">Houses</RouterLink>
        <RouterLink to="/about">About</RouterLink>
      </nav>
    </div>
  </header>
  <RouterView />

  <div v-if="houseStore.isLoadingRoute" class="loading-overlay">
    <div class="spinner"></div>
  </div>
</template>
