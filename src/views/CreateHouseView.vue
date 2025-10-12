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
import { ref } from "vue";
import { useRouter } from "vue-router";
import HouseForm from "@/components/HouseForm.vue";

const isSubmitting = ref(false);
const formError = ref(null);

const router = useRouter();

const BackToOverview = () => {
  router.push("/");
};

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
    const newHouse = await createHouseApi(formData);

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
