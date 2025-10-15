<template>
  <div v-if="isVisible" class="modal-overlay">
    <div class="modal-content">
      <h2 class="modal-title">{{ title }}</h2>
      <p class="modal-message">{{ message }}</p>
      <p class="modal-sub-message">{{ subMessage }}</p>
      <div class="modal-actions">
        <button class="btn btn-primary" @click="confirm">
          {{ confirmText }}
        </button>
        <button class="btn btn-secondary" @click="cancel">
          {{ cancelText }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * A generic confirmation modal component.
 * @props {boolean} isVisible - Controls the visibility of the modal.
 * @props {string} title - The title of the modal.
 * @props {string} message - The main message of the modal.
 * @props {string} subMessage - A secondary message for the modal.
 * @props {string} confirmText - Text for the confirm button.
 * @props {string} cancelText - Text for the cancel button.
 * @emits {confirm} - Emitted when the confirm button is clicked.
 * @emits {cancel} - Emitted when the cancel button is clicked.
 */
import { defineEmits, defineProps } from "vue";

defineProps({
  isVisible: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: "Confirm Action",
  },
  message: {
    type: String,
    default: "Are you sure?",
  },
  subMessage: {
    type: String,
    default: "",
  },
  confirmText: {
    type: String,
    default: "Yes",
  },
  cancelText: {
    type: String,
    default: "No",
  },
});

const emit = defineEmits(["confirm", "cancel"]);

const confirm = () => {
  emit("confirm");
};

const cancel = () => {
  emit("cancel");
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background-color: var(--color-background-2);
  padding: var(--spacing-lg);
  border-radius: var(--border-radius);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-align: center;
  max-width: 500px;
  width: 90%;
}

.modal-title {
  font-family: "Montserrat", sans-serif;
  font-size: 1.375rem;
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--spacing-sm);
  color: var(--color-text-primary);
}

.modal-message {
  font-family: "Open Sans", sans-serif;
  font-size: 1.125rem;
  color: var(--color-text-primary);
  margin-bottom: 0;
}

.modal-sub-message {
  font-family: "Open Sans", sans-serif;
  font-size: 1.125rem;
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-lg);
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
}

@media (max-width: 768px) {
  .modal-title {
    font-size: 0.875rem;
  }

  .modal-message,
  .modal-sub-message {
    font-size: 0.75rem;
  }

  .modal-actions button {
    font-size: 0.75rem;
  }
}
</style>
