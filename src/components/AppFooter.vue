<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
  console.log("[AppFooter] Mounted");
});

onUnmounted(() => {
  console.log("[AppFooter] Unmounted");
});
</script>

<template>
  <footer class="footer footer-center rounded-box bg-base-100 p-6 shadow">
    <aside>
      <p class="text-lg font-semibold">Shopify</p>
      <p class="text-base-content/70">
        E-commerce made easy. Your one-stop shop for everything online. &copy; 2024 Shopify Inc. All rights reserved.
      </p>
    </aside>

    <nav>
      <div class="grid grid-flow-col gap-4">
        <a href="#" class="link link-hover">Privacy</a>
        <a href="#" class="link link-hover">Terms</a>
        <a href="#" class="link link-hover">Support</a>
      </div>
    </nav>
  </footer>
</template>
