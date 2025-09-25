<script setup>
import { RouterLink, RouterView } from "vue-router";
import HelloWorld from "./components/HelloWorld.vue";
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
  <HelloWorld msg="You did it!" />
  <RouterView />
</template>
