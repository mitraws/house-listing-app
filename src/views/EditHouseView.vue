<template>
  <div class="background-image-container">
    <button class="back-button" @click="BackToOverview()">
      <img
        src="../components/icons/IconBackGrey.png"
        alt="Back icon"
        class="icon"
      />
      Back to overview
    </button>
    <h1>Edit listing</h1>

    <div class="form-content-wrapper">
      <HouseForm
        v-if="house"
        :initialData="house"
        @submit="handleFormSubmit"
        :isSubmitting="isSubmitting"
        :formError="formError"
      />
      <div v-else-if="!loading" class="error-message">House not found.</div>
      <div v-else class="loading-message">Loading house details...</div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import {
  getHouseById,
  updateHouse as updateHouseApi,
  uploadImage,
} from "@/api";
import HouseForm from "@/components/HouseForm.vue";

const router = useRouter();
const route = useRoute();

const house = ref(null);
const loading = ref(true);
const isSubmitting = ref(false);
const formError = ref(null);

const BackToOverview = () => {
  router.push("/");
};

const fetchHouse = async () => {
  try {
    loading.value = true;
    const houseId = route.params.id;
    const houseData = await getHouseById(houseId);
    if (houseData) {
      house.value = {
        streetName: houseData.location.street,
        houseNumber: houseData.location.houseNumber,
        numberAddition: houseData.location.houseNumberAddition,
        zip: houseData.location.zip,
        city: houseData.location.city,
        image: houseData.image || null,
        price: houseData.price,
        size: houseData.size,
        hasGarage: String(houseData.hasGarage), // Convert boolean to string for select input
        bedrooms: houseData.rooms.bedrooms,
        bathrooms: houseData.rooms.bathrooms,
        constructionYear: houseData.constructionYear,
        description: houseData.description,
      };
    } else {
      house.value = null;
    }
  } catch (error) {
    console.error("Error fetching house:", error);
    formError.value = "Failed to load house details.";
  } finally {
    loading.value = false;
  }
};

onMounted(fetchHouse);

const handleFormSubmit = async (formDataFromForm) => {
  formError.value = null;
  isSubmitting.value = true;

  const formData = new FormData();
  for (const key in formDataFromForm) {
    if (key === "hasGarage") {
      formData.append(key, String(formDataFromForm[key]));
    } else if (key !== "image" && formDataFromForm[key] !== null) {
      formData.append(key, formDataFromForm[key]);
    }
  }

  try {
    const houseId = route.params.id;
    await updateHouseApi(houseId, formData);

    if (formDataFromForm.image && typeof formDataFromForm.image !== "string") {
      await uploadImage(houseId, formDataFromForm.image);
    }

    router.push(`/houses/${houseId}`);
  } catch (error) {
    console.error("Error updating house:", error);
    formError.value = "Failed to update house. Please try again.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.background-image-container {
  max-width: none !important;
  background-image: url("@/assets/imgBackground.png");
  background-size: cover;
  background-attachment: fixed;
}

.form-content-wrapper {
  max-width: 20rem;
  font-size: 0.778rem;
  margin-top: var(--spacing-sm);
}

.form-content-wrapper input,
.form-content-wrapper select,
.form-content-wrapper textarea {
  width: 100%;
  margin-bottom: var(--spacing-sm);
}

textarea {
  min-height: 8rem;
}
</style>
