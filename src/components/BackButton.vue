<template>
  <button class="back-button" @click="goBack">
    <img :src="iconSrc" alt="Back to overview" class="icon" />
    <span v-if="!isMobile" class="text">Back to overview</span>
  </button>
</template>

<script setup>
/**
 * Reusable back button component that adapts its appearance based on mobile or desktop context.
 * @props {boolean} isMobile - Determines if the button should display mobile-specific styling (white icon, no text).
 */
import IconBackGrey from "@/components/icons/IconBackGrey.png";
import IconBackWhite from "@/components/icons/IconBackWhite.png";
import { computed } from "vue";
import { useRouter } from "vue-router";

const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false,
  },
});

const router = useRouter();

/**
 * Navigates back to the previous page in the history.
 */
const goBack = () => {
  router.go(-1);
};

/**
 * Computes the appropriate icon source based on the isMobile prop.
 * @type {ComputedRef<string>}
 */
const iconSrc = computed(() => {
  return props.isMobile ? IconBackWhite : IconBackGrey;
});
</script>

<style scoped>
.back-button {
  all: unset;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  cursor: pointer;
  font-family: "Montserrat", sans-serif;
  font-weight: var(--font-weight-semibold);
}

.text {
  font-size: 0.889rem;
  font-weight: var(--font-weight-semibold);
}

@media (max-width: 768px) {
  .text {
    display: none;
  }
}
</style>
