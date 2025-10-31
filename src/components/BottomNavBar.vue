<template>
  <nav class="bottom-nav-bar">
    <RouterLink :to="{ name: 'houses' }">
      <img
        :src="isHomeActive ? IconMobileHomeActive : IconMobileHome"
        alt="Home"
      />
    </RouterLink>
    <RouterLink :to="{ name: 'about' }">
      <img
        :src="isAboutActive ? IconMobileInfoActive : IconMobileInfo"
        alt="About"
      />
    </RouterLink>
  </nav>
</template>

<script setup>
/**
 * Mobile-specific bottom navigation bar for primary routes.
 */
import { computed } from "vue";
import { RouterLink, useRoute } from "vue-router";
import IconMobileHome from "@/components/icons/IconMobileHome.png";
import IconMobileHomeActive from "@/components/icons/IconMobileHomeActive.png";
import IconMobileInfo from "@/components/icons/IconMobileInfo.png";
import IconMobileInfoActive from "@/components/icons/IconMobileInfoActive.png";

const route = useRoute();
const isHomeActive = computed(() => route.name === "houses");
const isAboutActive = computed(() => route.name === "about");
</script>

<style scoped>
.bottom-nav-bar {
  display: none;
}

@media (max-width: 768px) {
  .bottom-nav-bar {
    display: flex;
    justify-content: space-around;
    align-items: center;
    position: fixed;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3rem;
    background-color: var(--color-background-2);
    box-shadow: 0 -2px 5px rgba(0, 0, 0, 0.1);
    z-index: 1000;
  }

  .bottom-nav-bar img {
    height: 1.5rem;
    width: auto;
  }
}
</style>
