<template>
  <button class="back-button" @click="BackToOverview()">
    <img :src="IconBackGrey" alt="Back icon" class="icon" />
    Back to overview
  </button>

  <div v-if="loading">Loading...</div>
  <div v-if="error" class="error-message">{{ error }}</div>
  <div v-else-if="house">
    <img :src="house.image" alt="House image" class="house-image" />

    <div class="listing-details">
      <div class="detail-header">
        <h1 class="address">{{ house.location.street }}</h1>
        <div v-if="house.madeByMe" class="action-buttons">
          <RouterLink :to="`/houses/${house.id}/edit`" class="edit-button">
            <img :src="IconEdit" alt="Edit icon" class="icon" />
          </RouterLink>
          <button class="delete-button" @click="handleDeleteClick">
            <img :src="IconDelete" alt="Delete icon" class="icon" />
          </button>
        </div>
      </div>
      <div class="stats">
        <span class="stat">
          <img :src="IconLocation" alt="Location icon" class="icon" />{{
            house.location.zip
          }}
          {{ house.location.city }}
        </span>
      </div>
      <div class="stats">
        <span class="stat">
          <img :src="IconPrice" alt="Price icon" class="icon" />
          € {{ house.price.toLocaleString() }}
        </span>
        <span class="stat">
          <img :src="IconSize" alt="Size icon" class="icon" />
          {{ house.size }} m²
        </span>
        <span class="stat">
          <img
            :src="IconConstructionYear"
            alt="Construction year icon"
            class="icon"
          />
          Built in {{ house.constructionYear }}
        </span>
      </div>
      <div class="stats">
        <span class="stat">
          <img :src="IconBed" alt="Bed icon" class="icon" />
          {{ house.rooms.bedrooms }}
        </span>
        <span class="stat">
          <img :src="IconBath" alt="bath icon" class="icon" />{{
            house.rooms.bathrooms
          }}
        </span>
        <span class="stat">
          <img :src="IconGarage" alt="Garage icon" class="icon" />
          {{ house.hasGarage ? "Yes" : "No" }}
        </span>
      </div>
      <div>
        <p>
          {{ house.description }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getHouseById } from "@/api";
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
import { defineProps, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const props = defineProps({
  id: { type: String, required: true },
});

const house = ref(null);
const loading = ref(false);
const error = ref(null);

onMounted(async () => {
  error.value = house.value = null;
  loading.value = true;

  try {
    house.value = await getHouseById(props.id);
  } catch (error) {
    console.error("Error fetching house:", error);
    error.value = error.toString();
  } finally {
    loading.value = false;
  }
});

const BackToOverview = () => {
  router.push("/");
};

const handleDeleteClick = () => {
  console.log("Delete button clicked for house ID:", props.id);
};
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
}
</style>
