<template>
  <div class="main-content-wrapper">
    <h1 class="mobile-page-title">About</h1>
    <h1 class="about-title desktop-only">About DTT Real Estate</h1>
    <h2 class="about-title mobile-only">About DTT Real Estate</h2>
    <p class="about-paragraph">
      Welcome to the DTT House Listing Application, developed as part of the DTT
      front-end assessment. This project showcases a clean, simple, and minimal
      implementation for managing house listings, allowing users to view,
      create, edit, and delete properties. Built with modern web technologies
      including Vue.js 3, Vite, Vue Router, and Pinia, and styled exclusively
      with plain CSS, this application reflects DTT's commitment to a
      detail-oriented approach, high-quality standards, and a strong work ethic,
      values consistently applied when working with renowned international
      brands such as Greenpeace, Randstad, ING, Philips, Rabobank, FOX Sports,
      and KPMG.
    </p>

    <h1 class="about-subtitle desktop-only">Design and Development</h1>
    <h2 class="about-subtitle mobile-only">Design and Development</h2>
    <div class="dtt-section">
      <img src="@/assets/logo.png" alt="DTT Logo" class="dtt-logo" />
      <div class="dtt-info">
        <p>By DTT</p>
        <a href="https://www.d-tt.nl" target="_blank">www.d-tt.nl</a>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * About page displaying information about the application and DTT.
 */
</script>

<style scoped>
.about-paragraph,
.about-subtitle {
  margin-top: 1.5rem;
}

.mobile-page-title {
  display: none;
}

h1.about-title.desktop-only,
h1.about-subtitle.desktop-only {
  display: block;
}

h2.about-title.mobile-only,
h2.about-subtitle.mobile-only {
  display: none;
}

@media (max-width: 768px) {
  h1.about-title.desktop-only,
  h1.about-subtitle.desktop-only {
    display: none;
  }

  h2.about-title.mobile-only,
  h2.about-subtitle.mobile-only {
    display: block;
  }

  .mobile-page-title {
    display: block;
    text-align: center;
  }

  .about-paragraph,
  .about-title,
  .about-subtitle,
  .dtt-section {
    margin-top: var(--spacing-sm);
  }
}
</style>
