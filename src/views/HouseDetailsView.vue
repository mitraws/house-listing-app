<template>
  <div class="house-details-page">
    <div class="main-content-wrapper">
      <button class="back-button" @click="BackToOverview()">
        <img :src="IconBackGrey" alt="Back icon" class="icon" />
        Back to overview
      </button>

      <div v-if="houseStore.error || deleteError" class="error-message">
        {{ houseStore.error || deleteError }}
      </div>

      <div v-else-if="houseStore.house">
        <img
          :src="houseStore.house.image"
          alt="House image"
          class="house-detail-image"
        />

        <div class="listing-details">
          <div class="detail-header">
            <h1 class="address" v-if="houseStore.house?.location">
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
            <StatItem
              v-if="houseStore.house?.location"
              :iconSrc="IconLocation"
              :value="`${houseStore.house.location.zip} ${houseStore.house.location.city}`"
              alt="Location icon"
            />
          </div>

          <div class="stats">
            <StatItem
              :iconSrc="IconPrice"
              :value="`€ ${houseStore.house.price.toLocaleString()}`"
              alt="Price icon"
            />
            <StatItem
              :iconSrc="IconSize"
              :value="`${houseStore.house.size} m²`"
              alt="Size icon"
            />
            <StatItem
              :iconSrc="IconConstructionYear"
              :value="`Built in ${houseStore.house.constructionYear}`"
              alt="Construction year icon"
            />
          </div>

          <div class="stats">
            <StatItem
              :iconSrc="IconBed"
              :value="houseStore.house.rooms.bedrooms"
              alt="Bed icon"
            />
            <StatItem
              :iconSrc="IconBath"
              :value="houseStore.house.rooms.bathrooms"
              alt="Bath icon"
            />
            <StatItem
              :iconSrc="IconGarage"
              :value="houseStore.house.hasGarage ? 'Yes' : 'No'"
              alt="Garage icon"
            />
          </div>

          <div>
            <p>{{ houseStore.house.description }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="mobile-top-toolbar" v-if="houseStore.house">
      <button class="mobile-actions" @click="BackToOverview">
        <img :src="IconBackWhite" alt="Back icon" class="icon" />
      </button>

      <div class="mobile-actions">
        <button class="mobile-actions" @click="goToEdit">
          <img :src="IconEditWhite" alt="Edit icon" class="icon" />
        </button>
        <button
          class="mobile-actions"
          @click="handleDeleteClick(houseStore.house.id)"
        >
          <img :src="IconDeleteWhite" alt="Delete icon" class="icon" />
        </button>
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
  </div>
</template>

<script setup>
/**
 * Displays the detailed information of a single house, including edit and delete options.
 */
import ConfirmationModal from "@/components/ConfirmationModal.vue";

import IconBackGrey from "@/components/icons/IconBackGrey.png";
import IconBackWhite from "@/components/icons/IconBackWhite.png";
import IconBath from "@/components/icons/IconBath.png";
import IconBed from "@/components/icons/IconBed.png";
import IconConstructionYear from "@/components/icons/IconConstructionYear.png";
import IconDelete from "@/components/icons/IconDelete.png";
import IconDeleteWhite from "@/components/icons/IconDeleteWhite.png";
import IconEdit from "@/components/icons/IconEdit.png";
import IconEditWhite from "@/components/icons/IconEditWhite.png";
import IconGarage from "@/components/icons/IconGarage.png";
import IconLocation from "@/components/icons/IconLocation.png";
import IconPrice from "@/components/icons/IconPrice.png";
import IconSize from "@/components/icons/IconSize.png";

import StatItem from "@/components/StatItem.vue";
import { useDeleteHouse } from "@/composables/useDeleteHouse";
import { useNavigation } from "@/composables/useNavigation";
import { useHouseStore } from "@/stores/houseStore";
import { useRouter } from "vue-router";

const { BackToOverview } = useNavigation();
const router = useRouter();
const houseStore = useHouseStore();

const {
  isModalVisible: deleteModalVisible,
  deleteError,
  handleDeleteClick,
  handleConfirmDelete,
  handleCancelDelete,
} = useDeleteHouse(router, () => router.push("/"));

const goToEdit = () => {
  router.push(`/houses/${houseStore.house.id}/edit`);
};
</script>

<style scoped>
.house-details-wrapper {
  position: relative;
}

.house-detail-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 0;
}

.listing-details {
  padding: var(--spacing-md);
  background-color: var(--color-background-2);
  font-weight: var(--font-weight-semibold);
  position: relative;
  top: -15px;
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

.delete-button,
.mobile-actions {
  all: unset;
  cursor: pointer;
}

.desktop-icon {
  display: flex;
  gap: 12px;
}

.mobile-top-toolbar {
  display: none;
}

@media (max-width: 768px) {
  .mobile-top-toolbar {
    display: flex;
    justify-content: space-between;
    position: fixed;
    top: var(--spacing-sm);
    left: var(--spacing-sm);
    right: var(--spacing-sm);
    z-index: 10;
    padding: var(--spacing-xl) var(--spacing-xs);
  }

  .mobile-actions {
    display: flex;
    gap: var(--spacing-sm);
  }

  .back-button,
  .action-icons {
    display: none;
  }

  .stat,
  .stats {
    margin-bottom: var(--spacing-xs);
    gap: var(--spacing-xs);
  }

  .listing-details {
    position: relative;
    top: -40px;
    z-index: 2;
    border-radius: 30px 30px 0 0;
    padding: var(--spacing-md);
  }
}
</style>
