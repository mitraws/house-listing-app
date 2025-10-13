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
        v-if="formattedHouseData"
        :initialData="formattedHouseData"
        @submit="handleFormSubmit"
        :isSubmitting="isSubmitting"
        :formError="formError"
      />
      <div
        v-else-if="!houseStore.loading && !houseStore.house"
        class="error-message"
      >
        House not found.
      </div>
      <div v-else-if="houseStore.loading" class="loading-message">
        Loading house details...
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { updateHouse as updateHouseApi, uploadImage } from "@/api";
import HouseForm from "@/components/HouseForm.vue";
import { useNavigation } from "@/composables/useNavigation";
import { createHouseFormData } from "@/utils/formDataHelper";
import { useHouseStore } from "@/stores/houseStore";

const router = useRouter();
const route = useRoute();

const { BackToOverview } = useNavigation();
const houseStore = useHouseStore();
const isSubmitting = ref(false);
const formError = ref(null);

onMounted(() => {
  houseStore.fetchHouseById(route.params.id);
});

const formattedHouseData = computed(() => {
  if (!houseStore.house) return null;
  const houseData = houseStore.house;
  return {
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
});

const handleFormSubmit = async (formDataFromForm) => {
  formError.value = null;
  isSubmitting.value = true;

  const formData = createHouseFormData(formDataFromForm);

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

<style scoped></style>
