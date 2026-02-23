<script setup>
import { onMounted, onUnmounted } from "vue";

onMounted(() => {
    console.log("[CarouselBanner] Mounted");
});

onUnmounted(() => {
    console.log("[CarouselBanner] Unmounted");
});
</script>

<template>
    <section class="rounded-box bg-gradient-to-r from-gray-900 via-gray-800 to-gray-700 p-12 text-white shadow-lg min-h-[70vh] flex items-center">
        <div class="mx-auto max-w-2xl space-y-4 text-center">
            <h1 class="text-4xl font-bold md:text-5xl">Welcome to Shopify</h1>
            <p class="text-lg opacity-90">
            Where you can find the best products at unbeatable prices. Start shopping now and experience the difference!
            </p>
            <a href="#products">
            <button type="button"
                class="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-gray-900">
                Shop Now
            </button>
            </a>
        </div>
    </section>
</template>
