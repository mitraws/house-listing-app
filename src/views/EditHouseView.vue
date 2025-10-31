<template>
  <FormPageLayout>
    <template #title>Edit listing</template>
    <div class="form-content-wrapper">
      <HouseForm
        v-if="formattedHouseData"
        :initialData="formattedHouseData"
        @submit="handleFormSubmit"
        :isSubmitting="houseStore.loading"
        :formError="houseStore.error?.message"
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
  </FormPageLayout>
</template>

<script setup>
/**
 * Page for editing an existing house listing.
 */
import FormPageLayout from "@/components/FormPageLayout.vue";
import HouseForm from "@/components/HouseForm.vue";
import { useHouseStore } from "@/stores/houseStore";
import { createHouseFormData } from "@/utils/formDataHelper";
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

const houseStore = useHouseStore();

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
  try {
    const houseId = route.params.id;
    const formData = createHouseFormData(formDataFromForm);
    await houseStore.updateHouse(houseId, formData, formDataFromForm.image);
    router.push({ name: 'house-details', params: { id: houseId } });
  } catch (error) {
    console.error("Error updating house:", error);
  }
};
</script>
