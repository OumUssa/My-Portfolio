<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import Header from "@/components/layouts/Header.vue";
import ToastContainer from "@/components/layouts/ToastContainer.vue";
import { useThemeStore } from "@/stores/theme";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/noto-sans-khmer";
import "./portfolio.css";

const route = useRoute();
const portfolio = computed(() => !["Login", "Admin"].includes(route.name));
useThemeStore().initTheme();
</script>

<template>
  <div :class="{ portfolio }">
    <Header v-if="portfolio" />
    <main>
      <router-view v-slot="{ Component }">
        <transition name="page">
          <component :is="Component" :key="route.path" />
        </transition>
      </router-view>
    </main>
    <ToastContainer />
  </div>
</template>
