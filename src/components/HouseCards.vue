<template>
  <div class="house-cards-container">
    <HouseCardItem
      v-for="house in props.houses"
      :key="house.id"
      :id="String(house.id)"
      :image="house.image"
      :location="house.location"
      :price="house.price"
      :zip="house.location.zip"
      :city="house.location.city"
      :size="house.size"
      :rooms="house.rooms"
      :isOwner="house.madeByMe"
      @delete-house="handleDeleteHouse"
    />
  </div>
</template>

<script setup>
/**
 * Displays a collection of house cards.
 * @props {Array<Object>} houses - An array of house objects to display.
 * @emits {delete-house} - Emitted when a delete action is triggered on a HouseCardItem.
 */
import { defineEmits, defineProps } from "vue";
import HouseCardItem from "./HouseCardItem.vue";

const props = defineProps({
  houses: {
    type: Array,
    required: true,
  },
});

const emit = defineEmits(["delete-house"]);

const handleDeleteHouse = (id) => {
  emit("delete-house", id);
};
</script>

<style scoped>
.house-cards-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin: var(--spacing-sm) 0;
}

@media (max-width: 768px) {
  .house-cards-container {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 20rem), 1fr));
    gap: var(--spacing-sm);
  }
}
</style>
