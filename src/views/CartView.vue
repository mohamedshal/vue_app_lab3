<script setup>
import { computed, onMounted } from "vue";
import { useCartStore } from "@/stores/cartStore";
import { useProductStore } from "@/stores/productStore";
import { useRouter } from "vue-router";

const cartStore = useCartStore();
const productStore = useProductStore(); 
const router = useRouter();

onMounted(() => {
    if (!productStore.products.length) {
        productStore.fetchProducts();
    }
});

let total = 0; // Initialize total variable
// cart items with products (only include items with valid price)
const cartItems = computed(() =>
    cartStore.getCartItemsWithProducts.filter(
        item => item && typeof item.price === "number"
    )
);

// subtotal per item
const itemSubtotal = (item) => {
    if (!item || typeof item.price !== "number") return 0;
    const price = item.price;
    const discount = typeof item.discount === "number" ? item.discount : 0;
    const quantity = typeof item.quantity === "number" ? item.quantity : 0;
    return (price - discount) * quantity;
};

// total price of all items
// const totalPrice = computed(() =>
//     cartItems.value.reduce((sum, item) => sum + itemSubtotal(item), 0)
// );

// format as USD
const formatCurrency = (value) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const handleRemoveItem = (productId) => {
    cartStore.removeFromCart(productId);
    total = 0; // Reset total to force re-computation
};

const handleContinueShopping = () => {
    router.push("/");
};
</script>

<template>
<main class="p-8">
    <h1 class="text-3xl font-bold mb-6">Cart</h1>

    <div v-if="cartItems.length === 0" class="text-center py-12">
        <p class="text-lg text-gray-500 mb-4">Empty cart</p>
        <button type="button" class="btn btn-primary" @click="handleContinueShopping">
            Keep shopping
        </button>
    </div>

    <div v-else class="space-y-4">
        <div v-for="item in cartItems" :key="item.id" class="flex items-center gap-6 p-4 bg-gray-100 rounded-lg">
            <img :src="item.image" :alt="item.title || item.name" class="w-24 h-24 object-cover rounded-lg" />

            <div class="flex-1">
                <h3 class="text-xl font-semibold">{{ item.title || item.name }}</h3>
                <p class="text-lg text-gray-600 mt-2">Quantity: {{ item.quantity }}</p>
                <p style="display: none;">{{ total += itemSubtotal(item) }}</p>
                <p class="text-lg text-gray-800 mt-1 font-medium">
                    Price: {{ formatCurrency(itemSubtotal(item)) }}
                </p>
            </div>

            <button type="button" @click="handleRemoveItem(item.id)" class="btn btn-error btn-sm">
                Remove
                
            </button>
        </div>

        <!-- Total price -->
        <div class="mt-8 p-4 bg-gray-200 rounded-lg text-right">
            {{ console.log("Total price computed:", total) }}
            <p class="text-2xl font-bold">Total: {{ formatCurrency(total) }}</p>
        </div>

        <div class="mt-4">
            <button type="button" class="btn btn-outline" @click="handleContinueShopping">
                Keep shopping
            </button>
        </div>
    </div>
</main>
</template>