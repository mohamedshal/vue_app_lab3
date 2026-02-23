<script setup>
import { onMounted, onUnmounted } from "vue";
import AppHeader from "./components/AppHeader.vue";
import AppFooter from "./components/AppFooter.vue";

onMounted(() => {
  console.log("[App] Mounted");
});

onUnmounted(() => {
  console.log("[App] Unmounted");
});
</script>

<template>
  <div class="min-h-screen bg-base-200">
    <div class="mx-auto flex min-h-screen max-w-12xl flex-col gap-8 px-4 py-6 md:px-8">
      <AppHeader />
      <RouterView />
      <AppFooter />
    </div>
  </div>
</template>
