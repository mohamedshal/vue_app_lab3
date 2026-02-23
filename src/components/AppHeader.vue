<script setup>
import { onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";

const cartStore = useCartStore();

onMounted(() => {
  console.log("[NavBar] Mounted");
});

onUnmounted(() => {
  console.log("[NavBar] Unmounted");
});
</script>

<template>
  <header class="rounded-box bg-base-100 shadow">
    <nav class="navbar">
      <div class="flex-1">
        <RouterLink to="/" class="btn btn-ghost text-xl normal-case">Shopify</RouterLink>
      </div>

      <div class="flex-none items-center gap-2">
        <!-- Cart Counter -->
        <RouterLink to="/cart" class="badge badge-lg bg-white text-from-gray-900 via-gray-800 to-gray-700  border border-gray-900  cursor-pointer hover:bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 hover:text-white transition-all duration-300 ease-in-out">
        <i class="fa-solid fa-cart-plus"></i> {{ cartStore.totalItems }} items
        </RouterLink>

        <!-- Mobile Menu -->
        <div class="dropdown dropdown-end md:hidden">
          <label tabindex="0" class="btn btn-ghost btn-circle">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </label>
          <ul tabindex="0" class="menu menu-sm dropdown-content z-1 mt-3 w-52 rounded-box bg-base-200 p-2 shadow">
            <li>
              <RouterLink to="/">Home</RouterLink>
            </li>
            <li>
              <RouterLink to="/cart">Cart</RouterLink>
            </li>
            <li>
              <RouterLink to="/about">About</RouterLink>
            </li>
          </ul>
        </div>

        <!-- Desktop Menu -->
        <ul class="menu menu-horizontal hidden gap-1 px-1 md:flex">
          <li>
            <RouterLink to="/">Home</RouterLink>
          </li>
          <li>
            <RouterLink to="/cart">Cart</RouterLink>
          </li>
          <li>
            <RouterLink to="/about">About</RouterLink>
          </li>
        </ul>
      </div>
    </nav>
  </header>
</template>
