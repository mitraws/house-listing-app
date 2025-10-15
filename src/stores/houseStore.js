import { defineStore } from "pinia";
import {
  getHouses as apiFetchHouses,
  getHouseById as apiFetchHouseById,
  createHouse as apiCreateHouse,
  uploadImage as apiUploadImage,
  deleteHouse as apiDeleteHouse,
  updateHouse as apiUpdateHouse,
} from "../api";

/**
 * Pinia store for managing house-related state and actions.
 */
export const useHouseStore = defineStore("house", {
  state: () => ({
    /** @type {Array<Object>} - List of all houses. */
    houses: [],
    /** @type {Object|null} - Currently selected house details. */
    house: null,
    /** @type {boolean} - Indicates if an API operation is in progress. */
    loading: false,
    /** @type {Error|null} - Stores any error that occurred during an API operation. */
    error: null,
    /** @type {boolean} - Indicates if a route-related data loading is in progress. */
    isLoadingRoute: false,
  }),
  actions: {
    /**
     * Wraps an async action to handle loading and error states automatically.
     */
    async withLoadingAndError(action) {
      this.loading = true;
      this.error = null;
      try {
        await action();
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },
    /**
     * Fetches all houses from the API and updates the `houses` state.
     */
    async fetchHouses() {
      await this.withLoadingAndError(async () => {
        const response = await apiFetchHouses();
        this.houses = response;
      });
    },
    /**
     * Fetches a single house by ID and updates the `house` state.
     */
    async fetchHouseById(id) {
      await this.withLoadingAndError(async () => {
        const response = await apiFetchHouseById(id);
        this.house = response;
      });
    },
    /**
     * Creates a new house listing and optionally uploads an image.
     */
    async createHouse(houseData, imageFile) {
      let newHouseResult;
      await this.withLoadingAndError(async () => {
        newHouseResult = await apiCreateHouse(houseData);
        if (imageFile) {
          await apiUploadImage(newHouseResult.id, imageFile);
        }
        this.house = newHouseResult;
      });
      return newHouseResult;
    },
    /**
     * Deletes a house listing by its ID and updates the state.
     */
    async deleteHouse(id) {
      await this.withLoadingAndError(async () => {
        await apiDeleteHouse(id);
        this.houses = this.houses.filter((house) => house.id !== id);
        if (this.house && this.house.id === id) {
          this.house = null;
        }
      });
    },
    /**
     * Updates an existing house listing and optionally uploads a new image.
     */
    async updateHouse(houseId, houseData, imageFile) {
      await this.withLoadingAndError(async () => {
        await apiUpdateHouse(houseId, houseData);
        if (imageFile && typeof imageFile !== "string") {
          await apiUploadImage(houseId, imageFile);
        }
        const index = this.houses.findIndex((house) => house.id === houseId);
        if (index !== -1) {
          await this.fetchHouseById(houseId);
          this.houses[index] = this.house;
        }
      });
    },
  },
});
