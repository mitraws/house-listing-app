<template>
  <div class="house-card" @click="goToDetails($event, id)">
    <div v-if="isOwner" class="action-icons" @click.stop>
      <RouterLink :to="`/houses/${id}/edit`">
        <img :src="IconEdit" alt="Edit icon" class="icon" />
      </RouterLink>
      <img
        :src="IconDelete"
        alt="Delete icon"
        class="icon"
        @click.stop="handleDeleteClick(id)"
      />
    </div>
    <img :src="image" alt="House image" class="house-image" />

    <div class="listing-information">
      <h3 class="address">{{ location.street }}</h3>
      <p>€ {{ price.toLocaleString() }}</p>
      <p class="location">{{ location.zip }} {{ location.city }}</p>

      <div class="stats">
        <span class="stat">
          <img :src="IconBed" alt="Bed icon" class="icon" />
          {{ rooms.bedrooms }}
        </span>
        <span class="stat">
          <img :src="IconBath" alt="Bath icon" class="icon" />
          {{ rooms.bathrooms }}
        </span>
        <span class="stat">
          <img :src="IconSize" alt="Size icon" class="icon" />{{ size }} m²
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * Displays a single house listing as a card, with options for editing and deleting if the user is the owner.
 * @props {string} id - The ID of the house.
 * @props {string} image - URL of the house image.
 * @props {object} location - Location details (street, zip, city).
 * @props {number} price - Price of the house.
 * @props {number} size - Size of the house in m².
 * @props {object} rooms - Number of bedrooms and bathrooms.
 * @props {boolean} isOwner - True if the current user owns this listing.
 * @emits {delete-house} - Emitted when the delete icon is clicked.
 */
import IconBath from "@/components/icons/IconBath.png";
import IconBed from "@/components/icons/IconBed.png";
import IconDelete from "@/components/icons/IconDelete.png";
import IconEdit from "@/components/icons/IconEdit.png";
import IconSize from "@/components/icons/IconSize.png";
import { useRouter } from "vue-router";

const router = useRouter();

defineProps({
  image: String,
  location: Object,
  price: Number,
  size: Number,
  rooms: Object,
  id: String,
  isOwner: Boolean,
});

const emit = defineEmits(["delete-house"]);

const handleDeleteClick = (id) => {
  emit("delete-house", id);
};

const goToDetails = (event, id) => {
  if (event.target.closest(".action-icons")) {
    return;
  }
  router.push({ name: "house-details", params: { id } });
};
</script>

<style scoped>
.house-card {
  display: flex;
  gap: var(--spacing-sm);
  border-radius: var(--border-radius);
  padding: var(--spacing-sm);
  background-color: var(--color-background-2);
  align-items: center;
  cursor: pointer;
}

.house-image {
  width: 8.125rem;
  height: 8.125rem;
  object-fit: cover;
  border-radius: var(--border-radius);
}

.listing-information {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  font-weight: var(--font-weight-semibold);
  font-size: 0.9rem;
}

.address {
  font-weight: var(--font-weight-semibold);
}

.location {
  color: var(--color-element-tertiary-2);
}

.house-card {
  position: relative;
}

.action-icons {
  position: absolute;
  top: var(--spacing-sm);
  right: var(--spacing-sm);
}

@media (max-width: 768px) {
  .listing-information {
    font-size: 0.75rem;
  }

  .house-image {
    width: 5.5rem;
    height: 5.5rem;
  }

  .action-icons {
    top: var(--spacing-sm);
    gap: var(--spacing-xs);
  }
}
</style>
