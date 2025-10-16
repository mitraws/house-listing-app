<template>
  <button class="back-button" @click="goBack">
    <img :src="iconSrc" alt="Back to overview" class="icon" />
    <span v-if="!isMobile" class="text">Back to overview</span>
  </button>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import IconBackGrey from "@/components/icons/IconBackGrey.png";
import IconBackWhite from "@/components/icons/IconBackWhite.png";

const props = defineProps({
  isMobile: {
    type: Boolean,
    default: false,
  },
});

const router = useRouter();

const goBack = () => {
  router.go(-1);
};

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

.icon {
  width: var(--spacing-sm);
  height: var(--spacing-sm);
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
