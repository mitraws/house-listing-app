import { defineStore } from "pinia";
import {
  fetchHouses as apiFetchHouses,
} from "../api";

export const useHouseStore = defineStore("house", {
  state: () => ({
    houses: [],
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
  },
});
