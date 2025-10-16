<template>
  <span class="stat">
    <img :src="iconSrc" :alt="altText" class="icon" />
    {{ value }}
  </span>
</template>

<script setup>
import { computed, defineProps } from "vue";

const props = defineProps({
  iconSrc: {
    type: String,
    required: true,
  },
  value: {
    type: [String, Number],
    required: true,
  },
  alt: {
    type: String,
    default: "statistic icon",
  },
});

const altText = computed(() => props.alt || "statistic icon");
</script>

<style scoped>
@media (max-width: 768px) {
  .icon {
    width: 0.7rem;
    height: 0.7rem;
  }
}
</style>
