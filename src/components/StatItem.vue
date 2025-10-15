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
.stat {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

.icon {
  width: 1rem;
  height: 1rem;
  object-fit: contain;
  display: inline-block;
}

@media (max-width: 768px) {
  .icon {
    width: 0.7rem;
    height: 0.7rem;
  }
}
</style>
