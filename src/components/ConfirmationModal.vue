<template>
  <div v-if="isVisible" class="modal-overlay">
    <div class="modal-content">
      <h2 class="modal-title">{{ title }}</h2>
      <p class="modal-message">{{ message }}</p>
      <p class="modal-sub-message">{{ subMessage }}</p>
      <div class="modal-actions">
        <button class="confirm-button" @click="confirm">{{ confirmText }}</button>
        <button class="cancel-button" @click="cancel">{{ cancelText }}</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  isVisible: {
    type: Boolean,
    required: true,
  },
  title: {
    type: String,
    default: 'Confirm Action',
  },
  message: {
    type: String,
    default: 'Are you sure?',
  },
  subMessage: {
    type: String,
    default: '',
  },
  confirmText: {
    type: String,
    default: 'Yes',
  },
  cancelText: {
    type: String,
    default: 'No',
  },
});

const emit = defineEmits(['confirm', 'cancel']);

const confirm = () => {
  emit('confirm');
};

const cancel = () => {
  emit('cancel');
};
</script>

<style scoped>
</style>
