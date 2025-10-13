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
        :isSubmitting="houseStore.loading"
        :formError="houseStore.error"
      />
    </div>
  </div>
</template>

<script setup>
import HouseForm from "@/components/HouseForm.vue";
import { useNavigation } from "@/composables/useNavigation";
import { createHouseFormData } from "@/utils/formDataHelper";
import { useRouter } from "vue-router";
import { useHouseStore } from "@/stores/houseStore";

const router = useRouter();
const { BackToOverview } = useNavigation();
const houseStore = useHouseStore();

const handleFormSubmit = async (formDataFromForm) => {
  try {
    const houseData = createHouseFormData(formDataFromForm);
    const newHouse = await houseStore.createHouse(
      houseData,
      formDataFromForm.image,
    );
    router.push(`/houses/${newHouse.id}`);
  } catch (error) {
    console.error("Error creating house:", error);
  }
};
</script>

<style scoped></style>
