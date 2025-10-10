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
          <label for="streetName">Street name*</label>
          <input
            type="text"
            id="streetName"
            v-model="form.streetName"
            placeholder="Enter the street name"
            :class="{ error: errors.streetName }"
            @blur="validate('streetName')"
          />
          <div v-if="errors.streetName" class="error-message">
            {{ errors.streetName }}
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="houseNumber">House number*</label>
            <input
              type="text"
              id="houseNumber"
              v-model="form.houseNumber"
              placeholder="Enter house number"
              :class="{ error: errors.houseNumber }"
              @blur="validate('houseNumber')"
            />
            <div v-if="errors.houseNumber" class="error-message">
              {{ errors.houseNumber }}
            </div>
          </div>
          <div class="form-group">
            <label for="numberAddition">Addition (optional)</label>
            <input
              type="text"
              id="numberAddition"
              v-model="form.numberAddition"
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
              :class="{ error: errors.zip }"
              @blur="validate('zip')"
            />
            <div v-if="errors.zip" class="error-message">{{ errors.zip }}</div>
          </div>
          <div class="form-group">
            <label for="city">City*</label>
            <input
              type="text"
              id="city"
              v-model="form.city"
              placeholder="e.g. Utrecht"
              :class="{ error: errors.city }"
              @blur="validate('city')"
            />
            <div v-if="errors.city" class="error-message">
              {{ errors.city }}
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="image">Upload picture (PNG or JPG)*</label>
          <div class="upload-picture" :class="{ error: errors.image }">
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
            ref="fileInput"
          />
          <div v-if="errors.image" class="error-message">
            {{ errors.image }}
          </div>
        </div>

        <div class="form-group">
          <label for="price">Price*</label>
          <input
            type="text"
            id="price"
            v-model="form.price"
            placeholder="e.g. €150.000"
            :class="{ error: errors.price }"
            @blur="validate('price')"
          />
          <div v-if="errors.price" class="error-message">
            {{ errors.price }}
          </div>
        </div>

        <div class="form-grid">
          <div class="form-group">
            <label for="size">Size*</label>
            <input
              type="text"
              id="size"
              v-model="form.size"
              placeholder="e.g. 60m2"
              :class="{ error: errors.size }"
              @blur="validate('size')"
            />
            <div v-if="errors.size" class="error-message">
              {{ errors.size }}
            </div>
          </div>
          <div class="form-group">
            <label for="garage">Garage*</label>
            <select
              id="garage"
              v-model="form.hasGarage"
              :class="[
                { error: errors.hasGarage },
                { 'placeholder-text': form.hasGarage === '' },
              ]"
              @blur="validate('hasGarage')"
            >
              <option value="" disabled selected hidden>Select</option>
              <option :value="true">Yes</option>
              <option :value="false">No</option>
            </select>
            <div v-if="errors.hasGarage" class="error-message">
              {{ errors.hasGarage }}
            </div>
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
              :class="{ error: errors.bedrooms }"
              @blur="validate('bedrooms')"
              min="0"
            />
            <div v-if="errors.bedrooms" class="error-message">
              {{ errors.bedrooms }}
            </div>
          </div>
          <div class="form-group">
            <label for="bathrooms">Bathrooms*</label>
            <input
              type="number"
              id="bathrooms"
              v-model="form.bathrooms"
              placeholder="Enter amount"
              :class="{ error: errors.bathrooms }"
              @blur="validate('bathrooms')"
              min="0"
            />
            <div v-if="errors.bathrooms" class="error-message">
              {{ errors.bathrooms }}
            </div>
          </div>
        </div>

        <div class="form-group">
          <label for="construction-date">Construction date*</label>
          <input
            type="text"
            id="construction-date"
            v-model="form.constructionYear"
            placeholder="e.g. 1990"
            :class="{ error: errors.constructionYear }"
            @blur="validate('constructionYear')"
          />
          <div v-if="errors.constructionYear" class="error-message">
            {{ errors.constructionYear }}
          </div>
        </div>

        <div class="form-group">
          <label for="description">Description*</label>
          <textarea
            id="description"
            v-model="form.description"
            placeholder="Enter description"
            :class="{ error: errors.description }"
            @blur="validate('description')"
          ></textarea>
          <div v-if="errors.description" class="error-message">
            {{ errors.description }}
          </div>
        </div>
        <div class="form-footer">
          <div v-if="formError" class="error-message general-error">
            {{ formError }}
          </div>
          <div class="button-wrapper">
            <button
              type="submit"
              class="post-button"
              :disabled="!isFormValid || isSubmitting"
              :class="{ 'btn-disabled': !isFormValid || isSubmitting }"
            >
              Post
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import IconClearWhite from "@/components/icons/IconClearWhite.png";
import IconUpload from "@/components/icons/IconUpload.png";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { createHouse as createHouseApi, uploadImage } from "@/api";

const fileInput = ref(null);
const isSubmitting = ref(false);

const router = useRouter();

const BackToOverview = () => {
  router.push("/");
};

const form = ref({
  streetName: "",
  houseNumber: "",
  numberAddition: "",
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

const errors = ref({});
const formError = ref(null);

const isFormValid = computed(() => {
  const requiredFields = [
    "streetName",
    "zip",
    "city",
    "image",
    "price",
    "size",
    "hasGarage",
    "bedrooms",
    "bathrooms",
    "constructionYear",
    "description",
  ];
  return requiredFields.every((field) => {
    if (field === "hasGarage") {
      return form.value[field] !== "";
    } else if (field === "image") {
      return form.value[field] !== null;
    } else {
      return !!form.value[field];
    }
  });
});

const previewImage = ref(null);
const hasUploaded = ref(false);

const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    form.value.image = file;
    validate("image");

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
  if (fileInput.value) {
    fileInput.value.value = "";
  }
  validate("image");
};

const createHouse = async () => {
  if (validate()) {
    formError.value = null;
    isSubmitting.value = true; // Disable button

    const formData = new FormData();
    for (const key in form.value) {
      if (key === "hasGarage") {
        formData.append(key, String(form.value[key]));
      } else if (key !== "image" && form.value[key] !== null) {
        formData.append(key, form.value[key]);
      }
    }

    try {
      const newHouse = await createHouseApi(formData);

      if (form.value.image) {
        await uploadImage(newHouse.id, form.value.image);
      }

      router.push(`/houses/${newHouse.id}`);
    } catch (error) {
      formError.value = "Failed to create house. Please try again.";
      console.error("Error creating house:", error);
    } finally {
      isSubmitting.value = false; // Re-enable button
    }
  } else {
    formError.value = "Please fill in all required fields.";
    console.log("Form is invalid", errors.value);
  }
};

const validate = (field = null) => {
  if (!field) {
    errors.value = {};
  }
  const fieldsToValidate = field
    ? [field]
    : [
        "streetName",
        "houseNumber",
        "zip",
        "city",
        "price",
        "size",
        "hasGarage",
        "bedrooms",
        "bathrooms",
        "constructionYear",
        "description",
        "image",
      ];

  fieldsToValidate.forEach((f) => {
    if (f === "hasGarage") {
      if (form.value[f] === "") {
        errors.value[f] = "Required field missing.";
      } else {
        errors.value[f] = null;
      }
    } else if (f === "image") {
      if (!form.value[f]) {
        errors.value[f] = "Required field missing.";
      } else {
        errors.value[f] = null;
      }
    } else {
      if (!form.value[f]) {
        errors.value[f] = "Required field missing.";
      } else {
        errors.value[f] = null;
      }
    }
  });
  return Object.keys(errors.value).every((key) => !errors.value[key]);
};
</script>

<style scoped>
.create-house-container {
  padding: 2rem;
  background-color: var(--background-2);
}

.upload-label {
  cursor: pointer;
}

.placeholder-text {
  color: var(--color-element-tertiary-2);
}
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
