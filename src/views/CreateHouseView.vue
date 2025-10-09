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
      <form @submit.prevent="createHouse">
        <div class="form-group">
          <label for="street">Street name*</label>
          <input
            type="text"
            id="street"
            v-model="form.street"
            placeholder="Enter the street name"
          />
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="number">House number*</label>
            <input
              type="text"
              id="number"
              v-model="form.number"
              placeholder="Enter house number"
            />
          </div>
          <div class="form-group">
            <label for="addition">Addition (optional)</label>
            <input
              type="text"
              id="addition"
              v-model="form.addition"
              placeholder="e.g. A"
            />
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="zip">Postal code*</label>
            <input
              type="text"
              id="zip"
              v-model="form.zip"
              placeholder="e.g. 1000 AA"
            />
          </div>
          <div class="form-group">
            <label for="city">City*</label>
            <input
              type="text"
              id="city"
              v-model="form.city"
              placeholder="e.g. Utrecht"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="image">Upload picture (PNG or JPG)*</label>
          <div class="upload-picture">
            <label v-if="!hasUploaded" for="file-upload" class="upload-label">
              <img :src="IconUpload" alt="Upload icon" class="icon" />
            </label>
            <div v-else class="uploaded-wrapper">
              <img
                :src="previewImage"
                alt="Uploaded preview"
                class="uploaded"
              />

              <button
                type="button"
                class="remove-btn"
                @click.stop.prevent="removeImage"
              >
                <img
                  :src="IconClearWhite"
                  alt="Remove uploaded image"
                  class="remove-icon"
                />
              </button>
            </div>
          </div>
          <input
            type="file"
            id="file-upload"
            class="hidden"
            accept="image/png, image/jpeg"
            @change="handleImageUpload"
          />
        </div>

        <div class="form-group">
          <label for="price">Price*</label>
          <input
            type="text"
            id="price"
            v-model="form.price"
            placeholder="e.g. €150.000"
          />
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="size">Size*</label>
            <input
              type="text"
              id="size"
              v-model="form.size"
              placeholder="e.g. 60m2"
            />
          </div>
          <div class="form-group">
            <label for="garage">Garage*</label>
            <select id="garage" v-model="form.hasGarage" required>
              <option value="" disabled selected hidden>Select</option>
              <option :value="true">Yes</option>
              <option :value="false">No</option>
            </select>
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="bedrooms">Bedrooms*</label>
            <input
              type="number"
              id="bedrooms"
              v-model="form.bedrooms"
              placeholder="Enter amount"
            />
          </div>
          <div class="form-group">
            <label for="bathrooms">Bathrooms*</label>
            <input
              type="number"
              id="bathrooms"
              v-model="form.bathrooms"
              placeholder="Enter amount"
            />
          </div>
        </div>

        <div class="form-group">
          <label for="construction-date">Construction date*</label>
          <input
            type="text"
            id="construction-date"
            v-model="form.constructionYear"
            placeholder="e.g. 1990"
          />
        </div>

        <div class="form-group">
          <label for="description">Description*</label>
          <textarea
            id="description"
            v-model="form.description"
            placeholder="Enter description"
          ></textarea>
        </div>
        <div class="button-wrapper">
          <button type="submit" class="post-button">Post</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import IconClearWhite from "@/components/icons/IconClearWhite.png";
import IconUpload from "@/components/icons/IconUpload.png";
import { ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const form = ref({
  street: "",
  number: "",
  addition: "",
  zip: "",
  city: "",
  image: null,
  price: null,
  size: null,
  hasGarage: "",
  bedrooms: null,
  bathrooms: null,
  constructionYear: "",
  description: "",
});

const previewImage = ref(null);
const hasUploaded = ref(false);

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    form.value.image = file;

    const reader = new FileReader();
    reader.onload = (e) => {
      previewImage.value = e.target.result;
      hasUploaded.value = true;
    };
    reader.readAsDataURL(file);
  }
};

const removeImage = () => {
  form.value.image = null;
  previewImage.value = null;
  hasUploaded.value = false;
};

const createHouse = () => {
  console.log(form.value);
};

const BackToOverview = () => {
  router.push("/");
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

.upload-picture {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 108px;
  height: 108px;
  border: 2px dashed var(--color-element-tertiary-2);
  cursor: pointer;
  margin-bottom: var(--spacing-sm);
}

.uploaded-wrapper {
  height: 100%;
}

.uploaded {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-btn {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 25px;
  height: 25px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.remove-btn:hover {
  transform: scale(1.15);
}

.remove-icon {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.hidden {
  display: none;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.button-wrapper {
  display: flex;
  justify-content: flex-end;
}

button.post-button {
  padding: var(--spacing-xs) var(--spacing-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-background-2);
  background-color: var(--color-element-primary);
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
  margin-bottom: var(--spacing-sm);
}

button.post-button:hover {
  background-color: #d34230;
}
</style>
