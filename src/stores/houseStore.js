import { defineStore } from "pinia";
import {
  fetchHouses as apiFetchHouses,
  fetchHouseById as apiFetchHouseById,
  createHouse as apiCreateHouse,
  uploadImage as apiUploadImage,
} from "../api";

export const useHouseStore = defineStore("house", {
  state: () => ({
    houses: [],
    house: null,
    loading: false,
    error: null,
  }),
  actions: {
    async fetchHouses() {
      this.loading = true;
      this.error = null;
      try {
        const response = await apiFetchHouses();
        this.houses = response.data;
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
        this.house = response.data;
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
        return newHouse;
      } catch (error) {
        this.error = error;
        throw error;
      } finally {
        this.loading = false;
      }
    },
  },
});
