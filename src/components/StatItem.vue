<template>
  <span class="stat">
    <img :src="iconSrc" :alt="altText" class="icon" />
    {{ value }}
  </span>
</template>

<script setup>
/**
 * Displays a single statistic item with an icon and a value.
 * @props {string} iconSrc - The source URL of the icon image.
 * @props {string|number} value - The value to display next to the icon.
 * @props {string} alt - The alt text for the icon image.
 */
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
