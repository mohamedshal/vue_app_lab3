<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  ctaLabel: {
    type: String,
    default: "Add to Cart",
  },
});

const cartStore = useCartStore();

// Fallback stock: API may not provide stock
const stock = computed(() => props.product.stock ?? 10);

// Fallback tags: API may not provide tags, we use category
const tags = computed(() => {
  if (props.product.tags && props.product.tags.length) return props.product.tags;
  if (props.product.category) return [props.product.category];
  return ["Uncategorized"];
});

// Formatted price
const formattedPrice = computed(() =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(props.product.price)
);

// Stock label & class
const stockLabel = computed(() => (stock.value > 0 ? `${stock.value} in stock` : "Out of stock"));
const stockClass = computed(() => (stock.value > 0 ? "badge-success" : "badge-error"));

// Handle Add to Cart
const handleAddToCart = () => {
  if (stock.value > 0) {
    cartStore.addToCart(props.product);
    console.log("✅ Added to cart:", props.product.title);
  }
};

onMounted(() => {
  console.log("[ProductView] Mounted:", props.product.title);
});

onUnmounted(() => {
  console.log("[ProductView] Unmounted:", props.product.title);
});
</script>

<template>
<article class="rounded-box bg-base-100 p-6 shadow-lg space-y-6">
  <!-- Product Title -->
  <h1 class="text-3xl font-bold md:text-4xl">{{ product.title }}</h1>

  <!-- Product Image -->
  <figure class="overflow-hidden rounded-lg bg-base-200">
    <img :src="product.image" :alt="product.title" class="h-full w-full object-cover" />
  </figure>

  <!-- Description -->
  <p class="text-base-content/80">{{ product.description }}</p>

  <!-- Tags / Category -->
  <div class="flex flex-wrap gap-2">
    <span v-for="tag in tags" :key="tag" class="badge badge-outline">#{{ tag }}</span>
  </div>

  <!-- Price & Stock -->
  <div class="flex flex-wrap items-center gap-3">
    <p class="text-2xl font-semibold">{{ formattedPrice }}</p>
    <span class="badge" :class="stockClass">{{ stockLabel }}</span>
  </div>

  <!-- Add to Cart Button -->
  <button class="btn btn-primary btn-wide w-full" :disabled="stock.value === 0" @click="handleAddToCart">
    {{ stock.value > 0 ? ctaLabel : "Out of Stock" }}
  </button>
</article>
</template>