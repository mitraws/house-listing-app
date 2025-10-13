import { defineStore } from "pinia";
import {
  getHouses as apiFetchHouses,
  getHouseById as apiFetchHouseById,
  createHouse as apiCreateHouse,
  uploadImage as apiUploadImage,
  deleteHouse as apiDeleteHouse,
  updateHouse as apiUpdateHouse,
} from "../api";

export const useHouseStore = defineStore("house", {
  state: () => ({
    houses: [],
    house: null,
    loading: false,
    error: null,
    isLoadingRoute: false,
  }),
  actions: {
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
    async fetchHouses() {
      await this.withLoadingAndError(async () => {
        const response = await apiFetchHouses();
        this.houses = response;
      });
    },
    async fetchHouseById(id) {
      await this.withLoadingAndError(async () => {
        const response = await apiFetchHouseById(id);
        this.house = response;
      });
    },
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
    async deleteHouse(id) {
      await this.withLoadingAndError(async () => {
        await apiDeleteHouse(id);
        this.houses = this.houses.filter((house) => house.id !== id);
        if (this.house && this.house.id === id) {
          this.house = null;
        }
      });
    },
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
