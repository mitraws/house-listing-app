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
    />
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import HouseCardItem from "./HouseCardItem.vue";

const props = defineProps({
  houses: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.house-cards-container {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  margin: var(--spacing-sm) 0;
}
</style>
