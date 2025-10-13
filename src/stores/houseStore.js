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
    async fetchHouses() {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiFetchHouses();
        this.houses = response;
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },
    async fetchHouseById(id) {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiFetchHouseById(id);
        this.house = response;
      } catch (error) {
        this.error = error;
      } finally {
        this.loading = false;
      }
    },
    async createHouse(houseData, imageFile) {
      this.loading = true;
      this.error = null;
      try {
        const newHouse = await apiCreateHouse(houseData);
        if (imageFile) {
          await apiUploadImage(newHouse.id, imageFile);
        }
        this.house = newHouse;
        return newHouse;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async deleteHouse(id) {
      this.loading = true;
      this.error = null;
      try {
        await apiDeleteHouse(id);
        this.houses = this.houses.filter((house) => house.id !== id);
        if (this.house && this.house.id === id) {
          this.house = null;
        }
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },
    async updateHouse(houseId, houseData, imageFile) {
      this.loading = true;
      this.error = null;
      try {
        await apiUpdateHouse(houseId, houseData);
        if (imageFile && typeof imageFile !== "string") {
          await apiUploadImage(houseId, imageFile);
        }
        const index = this.houses.findIndex((house) => house.id === houseId);
        if (index !== -1) {
          await this.fetchHouseById(houseId);
          this.houses[index] = this.house;
        }
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
