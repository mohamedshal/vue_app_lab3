<script setup>
import { computed, ref, onMounted } from "vue";
import { useRoute, RouterLink } from "vue-router";
import { useProductStore } from "@/stores/productStore";
import ProductDetails from "@/components/ProductDetails.vue";
import RelatedProducts from "@/components/RelatedProducts.vue";

const route = useRoute();
const productStore = useProductStore();

const productId = computed(() => parseInt(route.params.id));
const featuredProduct = ref(null);
const loading = ref(true);

const loadProduct = async () => {
  // Fetch products if not loaded yet
  if (productStore.products.length === 0) {
    await productStore.fetchProducts();
  }

  // Find the product
  featuredProduct.value = productStore.getProductById(productId.value) || null;
  loading.value = false;
};

onMounted(() => {
  loadProduct();
});
</script>

<template>
  <main class="space-y-12">
    <div v-if="loading" class="flex justify-center">
      <span class="loading loading-spinner loading-lg"></span>
    </div>

    <div v-else-if="!featuredProduct" role="alert" class="alert alert-error">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M12 9v2m0 4v2m0 4v2m8-6a9 9 0 11-18 0 9 9 0 0118 0z"></path>
      </svg>
      <div>
          <h3 class="font-bold">Error</h3>
          <div class="text-sm">
              Product with ID #{{ productId }} not found. Please check the URL and try again.
          </div>
      </div>
      <RouterLink to="/">
          <button class="btn btn-sm">Back to Home</button>
      </RouterLink>
    </div>

    <div v-else>
      <RouterLink to="/" class="btn btn-ghost btn-sm mb-6">
          ← Back to Products
      </RouterLink>
      <ProductDetails :product="featuredProduct" />
      <div class="mt-16 space-y-6">
          <RelatedProducts :products="productStore.products" :current-product-id="productId" />
      </div>
    </div>
  </main>
</template>