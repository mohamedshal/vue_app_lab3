<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
    console.log("[AboutView] Mounted");
});

onUnmounted(() => {
    console.log("[AboutView] Unmounted");
});
</script>

<template>
    <main class="space-y-6">
        <div class="space-y-4">
            <h1 class="text-4xl font-bold">About Us</h1>
            <p class="text-lg text-base-content/70">
                ShopDash is your trusted online store for quality products.
            </p>
        </div>

        <div class="rounded-box p-8 shadow-lg bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
    <h2 class="mb-4 text-2xl font-bold">Who Are We</h2>
    <p class="text-white/80">
        We offer a wide range of products at unbeatable prices, with fast shipping and excellent customer support. Our mission is to make online shopping easy and enjoyable for everyone.
    </p>
</div>

<div class="rounded-box p-8 shadow-lg bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 text-white">
    <h2 class="mb-4 text-2xl font-bold">Why Choosing Us</h2>
    <ul class="space-y-2 text-white/80">
        <li><i class="fa-regular fa-circle-check"></i> Cheep Products</li>
        <li><i class="fa-regular fa-circle-check"></i> Many Offers</li>
        <li><i class="fa-regular fa-circle-check"></i> Fast shipping</li>
        <li><i class="fa-regular fa-circle-check"></i> 24/7 Support</li>
    </ul>
</div>
    </main>
</template>
