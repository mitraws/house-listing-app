<template>
  <button class="back-button" @click="BackToOverview()">
    <img :src="IconBackGrey" alt="Back icon" class="icon" />
    Back to overview
  </button>

  <div v-if="houseStore.loading"></div>
  <div v-if="houseStore.error || deleteError" class="error-message">
    {{ houseStore.error || deleteError }}
  </div>
  <div v-else-if="houseStore.house">
    <img :src="houseStore.house.image" alt="House image" class="house-image" />

    <div class="listing-details">
      <div class="detail-header">
        <h1
          class="address"
          v-if="houseStore.house && houseStore.house.location"
        >
          {{ houseStore.house.location.street }}
        </h1>
        <div v-if="houseStore.house.madeByMe" class="action-icons">
          <RouterLink
            :to="`/houses/${houseStore.house.id}/edit`"
            class="edit-button"
          >
            <img :src="IconEdit" alt="Edit icon" class="icon" />
          </RouterLink>
          <button
            class="delete-button"
            @click="handleDeleteClick(houseStore.house.id)"
          >
            <img :src="IconDelete" alt="Delete icon" class="icon" />
          </button>
        </div>
      </div>
      <div class="stats">
        <span class="stat" v-if="houseStore.house && houseStore.house.location">
          <img :src="IconLocation" alt="Location icon" class="icon" />
          {{ houseStore.house.location.zip }}
          {{ houseStore.house.location.city }}
        </span>
      </div>
      <div class="stats">
        <span class="stat">
          <img :src="IconPrice" alt="Price icon" class="icon" />
          € {{ houseStore.house.price.toLocaleString() }}
        </span>
        <span class="stat">
          <img :src="IconSize" alt="Size icon" class="icon" />
          {{ houseStore.house.size }} m²
        </span>
        <span class="stat">
          <img
            :src="IconConstructionYear"
            alt="Construction year icon"
            class="icon"
          />
          Built in {{ houseStore.house.constructionYear }}
        </span>
      </div>
      <div class="stats">
        <span class="stat">
          <img :src="IconBed" alt="Bed icon" class="icon" />
          {{ houseStore.house.rooms.bedrooms }}
        </span>
        <span class="stat">
          <img :src="IconBath" alt="bath icon" class="icon" />
          {{ houseStore.house.rooms.bathrooms }}
        </span>
        <span class="stat">
          <img :src="IconGarage" alt="Garage icon" class="icon" />
          {{ houseStore.house.hasGarage ? "Yes" : "No" }}
        </span>
      </div>
      <div>
        <p>
          {{ houseStore.house.description }}
        </p>
      </div>
    </div>
  </div>

  <ConfirmationModal
    :isVisible="deleteModalVisible"
    title="Delete listing"
    message="Are you sure you want to delete this listing?"
    subMessage="This action cannot be undone."
    confirmText="YES, DELETE"
    cancelText="GO BACK"
    @confirm="handleConfirmDelete"
    @cancel="handleCancelDelete"
  />
</template>

<script setup>
import ConfirmationModal from "@/components/ConfirmationModal.vue";
import IconBackGrey from "@/components/icons/IconBackGrey.png";
import IconBath from "@/components/icons/IconBath.png";
import IconBed from "@/components/icons/IconBed.png";
import IconConstructionYear from "@/components/icons/IconConstructionYear.png";
import IconDelete from "@/components/icons/IconDelete.png";
import IconEdit from "@/components/icons/IconEdit.png";
import IconGarage from "@/components/icons/IconGarage.png";
import IconLocation from "@/components/icons/IconLocation.png";
import IconPrice from "@/components/icons/IconPrice.png";
import IconSize from "@/components/icons/IconSize.png";
import { useDeleteHouse } from "@/composables/useDeleteHouse";
import { useNavigation } from "@/composables/useNavigation";
import { defineProps, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useHouseStore } from "@/stores/houseStore";

const { BackToOverview } = useNavigation();
const router = useRouter();
const houseStore = useHouseStore();

const props = defineProps({
  id: { type: String, required: true },
});



const {
  isModalVisible: deleteModalVisible,
  deleteError,
  handleDeleteClick,
  handleConfirmDelete,
  handleCancelDelete,
} = useDeleteHouse(router, () => router.push("/"));
</script>

<style scoped>
.house-image {
  width: 100%;
  height: auto;
  object-fit: cover;
}

.listing-details {
  padding: var(--spacing-md);
  background-color: var(--color-background-2);
  font-weight: var(--font-weight-semibold);
}

.stat {
  margin-bottom: var(--spacing-sm);
}

.detail-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-sm);
}

.delete-button {
  all: unset;
  cursor: pointer;
}
</style>
