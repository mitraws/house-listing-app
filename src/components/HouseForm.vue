<template>
  <form @submit.prevent="handleSubmit">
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

    <div class="form-grid postal-city-grid">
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

    <ImageUploadInput
      id="image"
      v-model="form.image"
      :error="errors.image"
      @blur="validate('image')"
      :disabled="isSubmitting"
    />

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
          {{ isEditMode ? "Save" : "Post" }}
        </button>
      </div>
    </div>
  </form>
</template>

<script setup>
/**
 * Reusable form component for creating and editing house listings.
 * Handles input fields, image upload, and client-side validation.
 * @props {object} initialData - Initial data to pre-fill the form (for editing).
 * @props {boolean} isSubmitting - Indicates if the form is currently being submitted.
 * @props {string} formError - General error message for the form.
 * @emits {submit} - Emitted with form data when the form is successfully submitted.
 */
import { computed, ref, watch } from "vue";
import { useRoute } from "vue-router";
import ImageUploadInput from "./ImageUploadInput.vue";

const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({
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
    }),
  },
  isSubmitting: {
    type: Boolean,
    default: false,
  },
  formError: {
    type: String,
    default: null,
  },
});

const route = useRoute();

const isEditMode = computed(() => route.name === "edit-house");

const emit = defineEmits(["submit"]);

const form = ref({ ...props.initialData });

const errors = ref({});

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
    } else if (["price", "size"].includes(f)) {
      const numValue = Number(form.value[f]);
      if (!form.value[f] || isNaN(numValue) || numValue <= 0) {
        errors.value[f] = "Must be a positive number.";
      } else {
        errors.value[f] = null;
      }
    } else if (["bedrooms", "bathrooms"].includes(f)) {
      const numValue = Number(form.value[f]);
      if (
        form.value[f] === null ||
        form.value[f] === "" ||
        isNaN(numValue) ||
        numValue < 0
      ) {
        errors.value[f] = "Must be a non-negative number.";
      } else {
        errors.value[f] = null;
      }
    } else if (f === "constructionYear") {
      const yearValue = Number(form.value[f]);
      const currentYear = new Date().getFullYear();
      if (
        !form.value[f] ||
        isNaN(yearValue) ||
        yearValue < 1900 ||
        yearValue > currentYear
      ) {
        errors.value[f] =
          `Must be a valid year between 1900 and ${currentYear}.`;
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

watch(
  () => props.initialData,
  (newVal) => {
    form.value = { ...newVal };
  },
  { deep: true, immediate: true },
);

const isFormValid = computed(() => {
  const hasErrors = Object.values(errors.value).some((error) => error !== null);
  if (hasErrors) {
    return false;
  }

  const requiredFields = [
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

  for (const field of requiredFields) {
    const value = form.value[field];
    if (value === "" || value === null) {
      return false;
    }
  }

  return true;
});

const handleSubmit = () => {
  if (validate()) {
    emit("submit", form.value);
  }
};
</script>

<style scoped>
.upload-label {
  cursor: pointer;
}

.placeholder-text {
  color: var(--color-element-tertiary-2);
}

.form-content-wrapper input,
.form-content-wrapper select,
.form-content-wrapper textarea {
  width: 100%;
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
  gap: var(--spacing-xs);
}

.form-grid.postal-city-grid {
  grid-template-columns: 1fr;
}

.button-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: var(--spacing-sm);
}

.form-footer {
  margin-top: 0;
}

button.post-button {
  padding: var(--spacing-xs) 4rem;
  font-weight: var(--font-weight-bold);
  color: var(--color-background-2);
  background-color: var(--color-element-primary);
  border: none;
  border-radius: var(--border-radius);
  cursor: pointer;
}

.form-group {
  margin-bottom: var(--spacing-xxs);
}

@media (max-width: 768px) {
  .button-wrapper {
    justify-content: center;
  }

  button.post-button {
    width: 100%;
  }
}

button.post-button:hover {
  background-color: #d34230;
}
</style>
