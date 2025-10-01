<template>
  <h1 class="page-title">Houses</h1>
  <div>
    <input
      v-model="searchInput"
      type="text"
      placeholder="Search for a house"
      class="house-search-input"
    />
  </div>
    <div v-if="loading">Loading...</div>
    <div v-if="error">{{ error }}</div>
  <HouseCards v-else :houses="filteredHouses" />
</template>

<script setup>
import { getHouses } from "@/api";
import { computed, onMounted, ref } from "vue"
import HouseCards from "../components/HouseCards.vue";

const houses = ref([]);
const loading = ref(false);
const error = ref(null);
const searchInput = ref('')

const filteredHouses = computed(() => {
  if (searchInput.value) {
    return houses.value.filter((house) => {
      const city = house.location?.city?.toLowerCase() || ''
      const street = house.location?.street?.toLowerCase() || ''
      const query = searchInput.value.toLowerCase()

      return city.includes(query) || street.includes(query)
    })
  }
  return houses.value
})

onMounted(async () => {
  error.value = houses.value = null;
  loading.value = true;

  try {
    houses.value = await getHouses();
  } catch (error) {
    console.error("Error fetching houses:", error);
    error.value = error.toString();
  } finally {
    loading.value = false;
  }
});
</script>

.page-title {
  margin: 2.5rem 0 1.5rem;
}
