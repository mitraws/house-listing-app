<template>
  <div class="house-card" @click="goToDetails(id)">
    <img :src="image" alt="House image" class="house-image" />

    <div class="listing-information">
      <h3 class="address">{{ location.street }}</h3>
      <p>€ {{ price.toLocaleString() }}</p>
      <p class="location">{{ location.zip }} {{ location.city }}</p>

      <div class="stats">
        <span class="stat">
          <img
            src="../components/icons/IconBed.png"
            alt="Bed icon"
            class="icon"
          />
          {{ rooms.bedrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconBath.png"
            alt="Bath icon"
            class="icon"
          />{{ rooms.bathrooms }}
        </span>
        <span class="stat">
          <img
            src="../components/icons/IconSize.png"
            alt="Size icon"
            class="icon"
          />{{ size }} m²
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

defineProps({
  image: String,
  location: Object,
  price: Number,
  size: Number,
  rooms: Object,
  id: String,
});

const goToDetails = (id) => {
  router.push({ name: "house-details", params: { id } });
};
</script>

<style scoped>
.house-card {
  display: flex;
  gap: 1rem;
  border-radius: 0.375rem;
  padding: 1rem;
  background-color: var(--color-background-2);
  align-items: center;
  cursor: pointer;
}

.house-image {
  width: 8.125rem;
  height: 8.125rem;
  object-fit: cover;
  border-radius: 0.5rem;
}

.listing-information {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-family: "Open Sans", sans-serif;
  font-weight: var(--font-weight-semibold);
  font-size: 1rem;
  font-size: 0.9rem;
}

.address {
  font-weight: var(--font-weight-semibold);
}

.location {
  color: var(--color-element-tertiary-2);
}

.stats {
  display: flex;
  gap: 1rem;
  font-weight: var(--font-weight-semibold);
  font-size: 0.9rem;
  align-items: center;
}

.stat {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

@media (max-width: 768px) {
  .listing-information {
    font-size: 0.75rem;
  }
}
</style>
