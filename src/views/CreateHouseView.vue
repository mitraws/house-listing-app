<template>
  <FormPageLayout>
    <template #title>Create new listing</template>
    <div class="form-content-wrapper">
      <HouseForm
        @submit="handleFormSubmit"
        :isSubmitting="houseStore.loading"
        :formError="houseStore.error?.message"
      />
    </div>
  </FormPageLayout>
</template>

<script setup>
/**
 * Page for creating a new house listing.
 */
import FormPageLayout from "@/components/FormPageLayout.vue";
import HouseForm from "@/components/HouseForm.vue";
import { useHouseStore } from "@/stores/houseStore";
import { createHouseFormData } from "@/utils/formDataHelper";
import { useRouter } from "vue-router";

const router = useRouter();
const houseStore = useHouseStore();

const handleFormSubmit = async (formDataFromForm) => {
  try {
    const houseData = createHouseFormData(formDataFromForm);
    const newHouse = await houseStore.createHouse(
      houseData,
      formDataFromForm.image,
    );
    router.push({ name: 'house-details', params: { id: newHouse.id } });
  } catch (error) {
    console.error("Error creating house:", error);
  }
};
</script>
