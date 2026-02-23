<template>
  <main class="space-y-12 p-6 bg-gray-900 min-h-screen text-white">
    <!-- Banner -->
    <div data-aos="fade-up" data-aos-duration="3000">
        <CarouselBanner />
    </div>

    <!-- Products Section -->
    <section class="space-y-6" id="products">
      <div>
        <h2 class="text-3xl font-bold">Clothing Collection</h2>
        <p class="text-gray-400">Check out our latest fashion</p>
      </div>

      <!-- Loading -->
    <div data-aos="fade-up" data-aos-duration="3000">
        <div v-if="productStore.loadingFetch" class="flex justify-center">
        <span class="loading loading-spinner loading-lg"></span>
      </div>

      <!-- Error -->
      <div v-else-if="productStore.error" role="alert" class="alert alert-error">
        <span class="font-bold">Error:</span> {{ productStore.error }}
      </div>

      <!-- Products Grid -->
      <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <ProductCard
          v-for="product in productStore.products"
          :key="product.id"
          :product="product"
          action-label="View Details"
        />
      </div>
    </div>
    </section>
  </main>
</template>

<script setup>
import { onMounted } from "vue";
import { useProductStore } from "@/stores/productStore";
import ProductCard from "@/components/ProductCard.vue";
import CarouselBanner from "@/components/CarouselBanner.vue";
import AOS from "aos";
import "aos/dist/aos.css";

const productStore = useProductStore();

onMounted(async () => {
  await productStore.fetchProducts();
   AOS.init({
    duration: 1200,
    once: true,
  });
});
</script>