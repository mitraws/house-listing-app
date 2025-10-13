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
    <h1>Create new listing</h1>

    <div class="form-content-wrapper">
      <HouseForm
        @submit="handleFormSubmit"
        :isSubmitting="isSubmitting"
        :formError="formError"
      />
    </div>
  </div>
</template>

<script setup>
import { createHouse as createHouseApi, uploadImage } from "@/api";
import HouseForm from "@/components/HouseForm.vue";
import { useNavigation } from "@/composables/useNavigation";
import { createHouseFormData } from "@/utils/formDataHelper";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const { BackToOverview } = useNavigation();

const isSubmitting = ref(false);
const formError = ref(null);

const handleFormSubmit = async (formDataFromForm) => {
  formError.value = null;
  isSubmitting.value = true;

  const houseData = createHouseFormData(formDataFromForm);

  try {
    const newHouse = await createHouseApi(houseData);

    if (formDataFromForm.image) {
      await uploadImage(newHouse.id, formDataFromForm.image);
    }

    router.push(`/houses/${newHouse.id}`);
  } catch (error) {
    console.error("Error creating house:", error);
    formError.value = "Failed to create house. Please try again.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped></style>
