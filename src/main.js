/**
 * Main entry point for the Vue application.
 * Initializes the app, Pinia store, and Vue Router.
 */
import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";

import App from "./App.vue";
import router from "./router";

const app = createApp(App);

app.use(createPinia());
app.use(router);

app.mount("#app");
