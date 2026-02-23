<script setup>
import { computed, onMounted, onUnmounted } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";

const props = defineProps({
    product: {
        type: Object,
        required: true,
    },
});

const cartStore = useCartStore();
const productStore = useProductStore();

// Current product: fallback to props if productStore hasn't loaded
const currentProduct = computed(() => {
    const prod = productStore.getProductById(props.product.id);
    if (!prod) return { ...props.product, stock: 10 }; // default stock if missing
    if (!("stock" in prod)) prod.stock = 10; // ensure stock exists
    return prod;
});

// Price formatting
const formattedPrice = computed(() =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(currentProduct.value?.price ?? 0)
);

// Stock
const stock = computed(() => currentProduct.value?.stock ?? 0);

// Discount fallback
const discount = computed(() => currentProduct.value?.discount ?? 0);
const discountPercentage = computed(() =>
    discount.value > 0
        ? Math.round((discount.value / (currentProduct.value.price + discount.value)) * 100)
        : 0
);
const discountedPrice = computed(() => (currentProduct.value?.price ?? 0) - discount.value);
const formattedDiscountedPrice = computed(() =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(discountedPrice.value)
);

// Add to cart
const handleAddToCart = async () => {
    if (!currentProduct.value || stock.value <= 0) return;
    const result = await cartStore.addToCart(currentProduct.value);
    if (result.success) console.log("✅ Added to cart:", currentProduct.value.title);
    else console.warn("⚠️", result.error);
};

onMounted(() => {
    console.log(`[ProductDetails] Mounted - ${currentProduct.value?.title}`);
});

onUnmounted(() => {
    console.log(`[ProductDetails] Unmounted - ${currentProduct.value?.title}`);
});
</script>

<template>
<article v-if="currentProduct" class="rounded-box bg-base-100 p-8 shadow-lg">
    <div class="grid gap-8 md:grid-cols-2">
        <!-- Image Section -->
        <figure class="overflow-hidden rounded-lg bg-base-200">
            <img :src="currentProduct.image" :alt="currentProduct.title" class="h-full w-full object-cover" />
        </figure>

        <!-- Details Section -->
        <div class="space-y-6">
            <!-- Title -->
            <h1 class="text-3xl font-bold md:text-4xl">{{ currentProduct.title }}</h1>

            <!-- Description -->
            <p class="text-lg leading-relaxed text-base-content/80">{{ currentProduct.description }}</p>

            <!-- Price -->
            <div class="space-y-2">
                <div class="flex items-center gap-4">
                    <span class="text-4xl font-bold text-success">{{ formattedDiscountedPrice }}</span>
                    <span v-if="discount.value > 0" class="text-2xl line-through opacity-50">{{ formattedPrice }}</span>
                </div>
                <div v-if="discount.value > 0" class="badge badge-lg badge-error">
                    Save {{ discountPercentage }}%
                </div>
            </div>

            <!-- Stock -->
            <div class="divider"></div>
            <div class="space-y-4">
                <div v-if="stock > 0" class="badge badge-lg badge-success text-white">
                    ✓ In Stock ({{ stock }} available)
                </div>
                <div v-else class="badge badge-lg badge-error bg-opacity-70 text-white">
                    ✗ Out of Stock
                </div>
            </div>

            <!-- Category -->
            <div class="flex gap-2">
                <span class="badge badge-outline">Category: {{ currentProduct.category?.name || "N/A" }}</span>
            </div>

            <!-- Add to Cart Button -->
            <button type="button"
                class="btn btn-lg btn-primary w-full"
                :disabled="stock === 0"
                @click="handleAddToCart">
                {{ stock > 0 ? "Add to Cart" : "Out of Stock" }}
            </button>

            <!-- Product Details List -->
            <div class="divider"></div>
            <div class="space-y-3 rounded-lg bg-base-200 p-4">
                <h3 class="font-bold">Product Details:</h3>
                <ul class="space-y-2 text-sm">
                    <li><strong>Product ID:</strong> #{{ currentProduct.id }}</li>
                    <li><strong>Stock Quantity:</strong> {{ stock }} units</li>
                    <li><strong>Category:</strong> {{ currentProduct.category?.name || "N/A" }}</li>
                </ul>
            </div>
        </div>
    </div>
</article>

<div v-else class="flex justify-center items-center p-12">
    <span class="loading loading-spinner loading-lg"></span>
</div>
</template>