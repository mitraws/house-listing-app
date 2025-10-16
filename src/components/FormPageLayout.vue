<template>
  <div class="form-page-wrapper">
    <div class="main-content-wrapper form-page-content">
      <div class="form-header">
        <BackButton :isMobile="false" class="desktop-back-button" />
        <BackButton :isMobile="false" class="mobile-back-button" />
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
import BackButton from "@/components/BackButton.vue";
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

.desktop-back-button {
  display: inline-flex;
  margin-bottom: var(--spacing-md);
}

.mobile-back-button {
  display: none;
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

  .desktop-back-button {
    display: none;
  }

  .mobile-back-button {
    display: inline-flex;
    position: absolute;
    left: 0;
  }

  .page-title {
    flex-grow: 1;
    text-align: center;
  }
}
</style>
