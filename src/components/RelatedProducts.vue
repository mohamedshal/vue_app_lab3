<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import ProductCard from "./ProductCard.vue";

const props = defineProps({
  title: {
    type: String,
    default: "Related Products",
  },
  products: {
    type: Array,
    default: () => [],
  },
  currentProductId: {
    type: Number,
    required: true,
  },
  actionLabel: {
    type: String,
    default: "View Details",
  },
});

const filteredProducts = computed(() =>
  props.products.filter((p) => p.id !== props.currentProductId).slice(0, 4),
);

onMounted(() => {
  console.log("[RelatedProducts] Mounted");
});

onUnmounted(() => {
  console.log("[RelatedProducts] Unmounted");
});
</script>

<template>
  <section v-if="filteredProducts.length > 0" class="space-y-6">
    <header class="flex items-center justify-between">
      <h2 class="text-3xl font-bold">{{ title }}</h2>
      <span class="badge badge-lg badge-neutral">{{
        filteredProducts.length
      }} items</span>
    </header>

    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      <ProductCard v-for="product in filteredProducts" :key="product.id" :product="product"
        :action-label="actionLabel" />
    </div>
  </section>
</template>
