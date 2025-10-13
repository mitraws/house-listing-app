import { defineStore } from "pinia";
import {
  fetchHouses as apiFetchHouses,
  fetchHouseById as apiFetchHouseById,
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
  },
});
