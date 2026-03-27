import { createApp } from "vue";
import App from "./App.vue";
import { lazy } from "@/utils/lazy.ts";
import "./assets/styles/index.less";
createApp(App).directive("lazy", lazy).mount("#app");
