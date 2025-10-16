<template>
  <div class="form-group">
    <label for="image">Upload picture (PNG or JPG)*</label>
    <div
      class="upload-picture"
      :class="{ error: error, 'upload-disabled': disabled }"
    >
      <label v-if="!hasUploaded" for="file-upload" class="upload-label">
        <img :src="IconUpload" alt="Upload icon" class="icon" />
      </label>
      <div v-else class="uploaded-wrapper">
        <img :src="previewImage" alt="Uploaded preview" class="uploaded" />

        <button
          type="button"
          class="remove-btn"
          @click.stop.prevent="removeImage"
          :disabled="disabled"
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
      :disabled="disabled"
    />
    <div v-if="error" class="error-message">
      {{ error }}
    </div>
  </div>
</template>

<script setup>
/**
 * Component for uploading and previewing images, with validation and removal functionality.
 * @props {File|string|null} modelValue - The currently selected image file or its URL.
 * @props {string} error - Error message to display for the input.
 * @props {boolean} disabled - Disables the input and remove button.
 * @emits {update:modelValue} - Emitted when the selected image changes or is removed.
 */
import IconClearWhite from "@/components/icons/IconClearWhite.png";
import IconUpload from "@/components/icons/IconUpload.png";
import { defineEmits, defineProps, ref, watch } from "vue";

const props = defineProps({
  modelValue: {
    type: [File, String, null],
    default: null,
  },
  error: {
    type: String,
    default: null,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue"]);

const fileInput = ref(null);
const previewImage = ref(
  props.modelValue instanceof File
    ? URL.createObjectURL(props.modelValue)
    : props.modelValue,
);
const hasUploaded = ref(!!props.modelValue);

watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal instanceof File) {
      previewImage.value = URL.createObjectURL(newVal);
      hasUploaded.value = true;
    } else if (typeof newVal === "string" && newVal) {
      previewImage.value = newVal;
      hasUploaded.value = true;
    } else {
      previewImage.value = null;
      hasUploaded.value = false;
    }
  },
  { immediate: true },
);

/**
 * Handles the image file selection and updates the model value.
 * @param {Event} event - The change event from the file input.
 */
const handleImageUpload = (event) => {
  const file = event.target.files[0];
  if (file) {
    emit("update:modelValue", file);
  }
};

/**
 * Removes the currently uploaded image.
 */
const removeImage = () => {
  emit("update:modelValue", null);
  if (fileInput.value) {
    fileInput.value.value = "";
  }
};
</script>

<style scoped>
.form-group {
  margin-bottom: var(--spacing-xxs);
}

label {
  display: block;
  margin-bottom: 0.25rem;
  font-size: 0.778rem;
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

.upload-picture.error {
  border-color: var(--color-element-primary);
}

.upload-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.upload-disabled .upload-label {
  cursor: not-allowed;
}

.upload-label {
  cursor: pointer;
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

.error-message {
  font-family: "Montserrat", sans-serif;
  font-style: italic;
  font-weight: var(--font-weight-medium);
  font-size: 0.778rem;
  color: var(--color-element-primary);
  margin-top: -0.5rem;
}
</style>
