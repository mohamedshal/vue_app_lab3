import { defineStore } from "pinia";
import { computed } from "vue";
import { useLocalStorage } from "@/composables/useLocalStorage";
import { useProductStore } from "./productStore";

export const useCartStore = defineStore("cart", () => {
	const items = useLocalStorage("cart", []);

	const productStore = useProductStore();

	const totalItems = computed(() => {
		return items.value.reduce((sum, item) => sum + item.quantity, 0);
	});

	const totalPrice = computed(() => {
		return items.value.reduce((sum, item) => {
			// Get latest product data from productStore (single source of truth)
			const product = productStore.getProductById(item.id);
			if (!product) return sum;

			// Calculate price using CURRENT product data
			const price = product.price - (product.discount || 0);
			return sum + price * item.quantity;
		}, 0);
	});

	const addToCart = async product => {
		if (!product) {
			return {
				success: false,
				message: "Invalid product",
				error: "Product data is missing",
			};
		}

		try {
			const result = await productStore.decreaseStock(product.id);

			if (!result.success) {
				return {
					success: false,
					message: `Cannot add "${product.name}" to cart`,
					error: result.error,
				};
			}

			const cartItem = {
				id: product.id,
				quantity: 1,
			};

			const existingItem = items.value.find(item => item.id === cartItem.id);
			if (existingItem) {
				existingItem.quantity++;
			} else {
				items.value.push(cartItem);
			}

			console.log(`✅ Added "${product.name}" to cart. New stock: ${result.product.stock}`);
			return {
				success: true,
				message: `Added "${product.name}" to cart`,
				error: null,
			};
		} catch (err) {
			console.error(`❌ Error adding "${product.name}" to cart:`, err);
			return {
				success: false,
				message: `Failed to add "${product.name}" to cart`,
				error: err.message || "Unknown error",
			};
		}
	};

	const getCartItemsWithProducts = computed(() => {
		return items.value
			.map(cartItem => {
				const product = productStore.getProductById(cartItem.id);
				return {
					quantity: cartItem.quantity,
					...product,
				};
			})
			.filter(item => item.id);
	});

	const removeFromCart = productId => {
		const index = items.value.findIndex(item => item.id === productId);
		if (index > -1) {
			const cartItem = items.value.splice(index, 1)[0];
			const product = productStore.getProductById(cartItem.id);
			console.log(`✓ Removed \"${product?.name || "Product"}\" from cart`);
		}
	};

	const clearCart = () => {
		items.value = [];
		console.log("✓ Cart cleared");
	};

	return {
		items,
		totalItems,
		totalPrice,
		addToCart,
		removeFromCart,
		clearCart,
		getCartItemsWithProducts,
	};
});
