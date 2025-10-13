<template>
  <div class="page-title-bar">
    <h1>Houses</h1>
    <div class="create-new-button">
      <RouterLink to="/create">
        <img :src="IconPlusWhite" alt="Create icon" class="icon" />CREATE
        NEW</RouterLink
      >
    </div>
  </div>

  <div class="search-and-sort-bar">
    <div class="search-input-wrapper">
      <span class="search-icon-wrapper">
        <img :src="IconSearch" alt="Search icon" class="icon" />
      </span>

      <input
        v-model="searchInput"
        type="text"
        placeholder="Search for a house"
        class="house-search-input"
      />

      <span v-if="searchInput" @click="clearSearch" class="clear-icon-wrapper">
        <img :src="IconClear" alt="Clear search icon" class="icon" />
      </span>
    </div>
    <div class="sort-buttons">
      <button
        :class="{ active: currentSortKey === 'price' }"
        @click="sortBy('price')"
      >
        Price
      </button>
      <button
        :class="{ active: currentSortKey === 'size' }"
        @click="sortBy('size')"
      >
        Size
      </button>
    </div>
  </div>

  <div>
    <p v-if="searchInput && filteredHouses.length" class="search-results-info">
      {{ filteredHouses.length }} results found
    </p>
    <div
      v-else-if="searchInput && !filteredHouses.length"
      class="no-results-message"
    >
      <img
        :src="imgEmptyHouses"
        alt="No houses found"
        class="empty-houses-image"
      />
      <p>
        No results found. <br />
        Please try another keyword.
      </p>
    </div>
  </div>
  <div v-if="loading">Loading...</div>
  <div v-if="error || deleteError" class="error-message">
    {{ error || deleteError }}
  </div>
  <HouseCards
    v-if="!loading && !error && !deleteError"
    :houses="sortedHouses"
    @delete-house="handleDeleteClick"
  />

  <ConfirmationModal
    :isVisible="deleteModalVisible"
    title="Delete listing"
    message="Are you sure you want to delete this listing?"
    subMessage="This action cannot be undone."
    confirmText="YES, DELETE"
    cancelText="GO BACK"
    @confirm="handleConfirmDelete"
    @cancel="handleCancelDelete"
  />
</template>

<script setup>
import { getHouses } from "@/api";
import imgEmptyHouses from "@/assets/imgEmptyHouses.png";
import ConfirmationModal from "@/components/ConfirmationModal.vue";
import HouseCards from "@/components/HouseCards.vue";
import IconClear from "@/components/icons/IconClear.png";
import IconPlusWhite from "@/components/icons/IconPlusWhite.png";
import IconSearch from "@/components/icons/IconSearch.png";
import { useDeleteHouse } from "@/composables/useDeleteHouse";
import { computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();

const houses = ref([]);
const loading = ref(false);
const error = ref(null);
const searchInput = ref("");
const currentSortKey = ref("price");

const fetchHouses = async () => {
  loading.value = true;
  error.value = null;
  try {
    houses.value = await getHouses();
  } catch (err) {
    error.value = "Failed to fetch houses.";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const {
  isModalVisible: deleteModalVisible,
  deleteError,
  handleDeleteClick,
  handleConfirmDelete,
  handleCancelDelete,
} = useDeleteHouse(router, fetchHouses);

const filteredHouses = computed(() => {
  if (!searchInput.value) {
    return houses.value;
  }
  const query = searchInput.value.toLowerCase();
  return houses.value.filter((house) => {
    const city = house.location?.city?.toLowerCase() || "";
    const street = house.location?.street?.toLowerCase() || "";
    return city.includes(query) || street.includes(query);
  });
});

const sortedHouses = computed(() => {
  const housesCopy = [...filteredHouses.value];
  if (currentSortKey.value === "price") {
    return housesCopy.sort((a, b) => a.price - b.price);
  } else if (currentSortKey.value === "size") {
    return housesCopy.sort((a, b) => b.size - a.size);
  }
  return housesCopy;
});

const sortBy = (key) => {
  currentSortKey.value = key;
};

const clearSearch = () => {
  searchInput.value = "";
};

onMounted(fetchHouses);
</script>

<style scoped>
.page-title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: var(--spacing-md);
}

.create-new-button a {
  display: flex;
  align-items: center;
  background-color: var(--color-element-primary);
  color: var(--color-background-2);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius);
  font-weight: var(--font-weight-bold);
  font-size: 1rem;
}

.create-new-button .icon {
  display: inline-block;
  vertical-align: middle;
  margin-right: var(--spacing-xs);
}

.search-and-sort-bar {
  position: relative;
  display: flex;
  justify-content: space-between;
  margin-top: var(--spacing-sm);
}

.search-input-wrapper {
  position: relative;
  width: 50%;
  display: inline-block;
}

.house-search-input {
  width: 100%;
  background-color: var(--color-element-tertiary-1);
  padding: var(--spacing-xs) var(--spacing-xl);
}

.search-icon-wrapper,
.clear-icon-wrapper {
  position: absolute;
  top: 50%;
  display: flex;
  transform: translateY(-50%);
}

.search-icon-wrapper {
  pointer-events: none;
  left: var(--spacing-xs);
}

.clear-icon-wrapper {
  cursor: pointer;
  right: var(--spacing-xs);
}

.search-results-info {
  font-weight: var(--font-weight-semibold);
  margin: var(--spacing-md) 0;
}

.no-results-message {
  text-align: center;
  position: fixed;
  top: 40%;
  left: 40%;
  color: var(--color-text-secondary);
  font-size: 1.125rem;
}

.empty-houses-image {
  max-width: 250px;
  height: auto;
  align-self: center;
  margin-bottom: var(--spacing-sm);
}

.error-message {
  font-family: "Montserrat", sans-serif;
  font-weight: var(--font-weight-medium);
  font-style: italic;
  font-size: 0.875rem;
}

@media (max-width: 768px) {
  .error-message {
    font-size: 0.75rem;
  }

  .no-results-message {
    font-size: 0.875rem;
  }

  .create-new-button a {
    font-size: 0.667rem; /* 12px */
  }
}
</style>
