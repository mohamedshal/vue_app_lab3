<script setup>
import AOS from "aos";
import "aos/dist/aos.css";
import { computed } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";
import { RouterLink } from "vue-router";

const props = defineProps({
  product: { type: Object, required: true },
  actionLabel: { type: String, default: "View Product" },
});

const cartStore = useCartStore();
const productStore = useProductStore();

const currentProduct = computed(() => productStore.getProductById(props.product.id) || props.product);

const formattedPrice = computed(() =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(currentProduct.value.price)
);

const stockLabel = computed(() =>
  currentProduct.value.stock > 0 ? `${currentProduct.value.stock} left` : "Out of stock"
);

const stockClass = computed(() =>
  currentProduct.value.stock > 0 ? "badge-success" : "badge-error"
);

const handleAddToCart = async () => {
  try {
    const result = await cartStore.addToCart(currentProduct.value);
    if (result.success) console.log("✅ Added to cart:", currentProduct.value.title);
    else console.warn("⚠️", result.error);
  } catch (err) {
    console.error("❌ Error adding to cart:", err);
  }
};
AOS.init({
    duration: 1200,
    once: true,
  });
</script>

<template>
  <div data-aos="fade-up" data-aos-duration="3000">
      <article
    class="card h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white shadow-md transition hover:shadow-lg"
  >
    <figure class="relative aspect-video overflow-hidden rounded-t-lg bg-gray-800">
      <img
        :src="currentProduct.image"
        :alt="currentProduct.title"
        class="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        loading="lazy"
      />
    </figure>

    <div class="card-body gap-3">
      <h3 class="card-title text-lg font-bold">{{ currentProduct.title }}</h3>
      <p class="text-sm text-gray-300 line-clamp-2">{{ currentProduct.description.split(" ").slice(0, 7).join(" ")}}</p>

      <div class="flex flex-col mt-2">
        <span class="text-lg font-semibold">{{ formattedPrice }}</span>
        <span class="badge badge-sm mt-1" :class="stockClass">{{ stockLabel }}</span>
      </div>

      <div class="card-actions mt-auto flex justify-between items-center">
        <button
          type="button"
          class="btn btn-sm btn-outline"
          :disabled="currentProduct.stock === 0"
          @click="handleAddToCart"
        >
          Add Cart
        </button>

        <RouterLink :to="`/product/${currentProduct.id}`">
          <button
            type="button"
            class="btn btn-sm btn-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300"
            :disabled="currentProduct.stock === 0"
          >
            {{ actionLabel }}
          </button>
        </RouterLink>
      </div>
    </div>
  </article>
  </div>

</template>