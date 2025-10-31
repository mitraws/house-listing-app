<template>
  <div class="main-content-wrapper">
    <div class="page-title-bar">
      <h1>Houses</h1>
      <div class="create-new-button">
        <RouterLink :to="{ name: 'create-house' }" class="desktop-create-new">
          <img :src="IconPlusWhite" alt="Create icon" class="icon" />CREATE
          NEW</RouterLink
        >
        <RouterLink :to="{ name: 'create-house' }" class="mobile-create-new">
          <img :src="IconPlusGrey" alt="Create icon" class="icon" />
        </RouterLink>
      </div>
    </div>

    <div
      class="search-and-sort-bar"
      :class="{ 'no-results-active': searchInput && !filteredHouses.length }"
    >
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

        <span
          v-if="searchInput"
          @click="clearSearch"
          class="clear-icon-wrapper"
        >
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
      <p
        v-if="searchInput && filteredHouses.length"
        class="search-results-info"
      >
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
    <div v-if="houseStore.loading">Loading...</div>
    <div v-if="houseStore.error || deleteError" class="error-message">
      {{ houseStore.error || deleteError }}
    </div>
    <HouseCards
      v-if="!houseStore.loading && !houseStore.error && !deleteError"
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
  </div>
</template>

<script setup>
/**
 * Houses overview page, displaying a list of houses with search, sort, and delete functionalities.
 */
import imgEmptyHouses from "@/assets/imgEmptyHouses.png";
import ConfirmationModal from "@/components/ConfirmationModal.vue";
import HouseCards from "@/components/HouseCards.vue";
import IconClear from "@/components/icons/IconClear.png";
import IconPlusGrey from "@/components/icons/IconPlusGrey.png";
import IconPlusWhite from "@/components/icons/IconPlusWhite.png";
import IconSearch from "@/components/icons/IconSearch.png";
import { useDeleteHouse } from "@/composables/useDeleteHouse";
import { useHouseStore } from "@/stores/houseStore";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const houseStore = useHouseStore();
const searchInput = ref("");
const currentSortKey = ref("price");

const {
  isModalVisible: deleteModalVisible,
  deleteError,
  handleDeleteClick,
  handleConfirmDelete,
  handleCancelDelete,
} = useDeleteHouse(router, houseStore.fetchHouses);

const filteredHouses = computed(() => {
  if (!Array.isArray(houseStore.houses)) {
    return [];
  }

  if (!searchInput.value) {
    return houseStore.houses;
  }
  const query = searchInput.value.toLowerCase();
  return houseStore.houses.filter((house) => {
    const city = house.location?.city?.toLowerCase() || "";
    const street = house.location?.street?.toLowerCase() || "";
    const zip = house.location?.zip?.toLowerCase() || "";
    const price = String(house.price).toLowerCase() || "";
    const size = String(house.size).toLowerCase() || "";
    return (
      city.includes(query) ||
      street.includes(query) ||
      zip.includes(query) ||
      price.includes(query) ||
      size.includes(query)
    );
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

/**
 * Sorts the list of houses based on the provided key.
 * @param {string} key - The key to sort by (e.g., 'price', 'size').
 */
const sortBy = (key) => {
  currentSortKey.value = key;
};

/**
 * Clears the search input.
 */
const clearSearch = () => {
  searchInput.value = "";
};
</script>

<style scoped>
.page-title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.create-new-button .desktop-create-new {
  display: flex;
  align-items: center;
  background-color: var(--color-element-primary);
  color: var(--color-background-2);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--border-radius);
  font-weight: var(--font-weight-bold);
  font-size: 1rem;
}

.create-new-button .mobile-create-new {
  display: none; /* Hidden by default */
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

.create-new-button .desktop-create-new .icon {
  display: inline-block;
  vertical-align: middle;
  margin-right: var(--spacing-xs);
}

@media (max-width: 768px) {
  .no-results-message {
    font-size: 0.875rem;
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  .create-new-button .desktop-create-new {
    display: none; /* Hide desktop version on mobile */
  }

  .create-new-button .mobile-create-new {
    display: flex; /* Show mobile version on mobile */
    align-items: center;
    justify-content: center;
    background-color: transparent; /* No background for just the icon */
    padding: 0;
  }

  .page-title-bar h1 {
    flex-grow: 1;
    text-align: center;
  }

  .search-and-sort-bar {
    display: block;
  }

  .search-input-wrapper {
    width: 100%;
  }

  .house-search-input {
    padding: var(--spacing-xs) var(--spacing-sm) var(--spacing-xs)
      var(--spacing-lg);
  }

  .search-icon-wrapper .icon,
  .clear-icon-wrapper .icon {
    width: 1rem;
    height: 1rem;
  }
}
</style>
