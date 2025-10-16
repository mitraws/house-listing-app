<template>
  <div class="form-page-wrapper">
    <div class="main-content-wrapper form-page-content">
      <div class="form-header">
        <button class="back-button" @click="BackToOverview()">
          <img :src="IconBackGrey" alt="Back icon" class="icon" />
          Back to overview
        </button>
        <h1 class="page-title"><slot name="title"></slot></h1>
      </div>
      <slot></slot>
    </div>
  </div>
</template>

<script setup>
/**
 * Layout component for form pages, providing a consistent header with a back button and a title slot.
 */
import IconBackGrey from "@/components/icons/IconBackGrey.png";
import { useNavigation } from "@/composables/useNavigation";

const { BackToOverview } = useNavigation();
</script>

<style scoped>
.form-page-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-image: url("../assets/imgBackground.png");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.form-page-content {
  flex-grow: 1;
  position: relative;
  z-index: 1;
  padding-bottom: var(--spacing-lg);
}

@media (max-width: 768px) {
  .form-page-content {
    padding-top: var(--spacing-sm);
  }

  .form-header {
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    width: 100%;
    margin-bottom: var(--spacing-sm);
  }

  .form-header .back-button {
    position: absolute;
    left: 0;
    margin-bottom: 0;
    font-size: 0; /* Hide the text node */
  }

  .form-header .back-button .icon {
    font-size: 1rem; /* Reset font-size for icon if it was inherited */
  }

  .page-title {
    flex-grow: 1;
    text-align: center;
  }
}
</style>
