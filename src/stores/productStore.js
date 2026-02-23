// src/stores/productStore.js
import { defineStore } from "pinia";
import { ref } from "vue";

export const useProductStore = defineStore("product", () => {
	const API_BASE_URL = "https://fakestoreapi.com/products";

	const products = ref([]);
	const loadingFetch = ref(false);
	const error = ref(null);

	const fetchProducts = async () => {
		loadingFetch.value = true;
		error.value = null;

		try {
			const response = await fetch(API_BASE_URL);
			if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

			const data = await response.json();

			// Filter only clothing products
			products.value = data
				.filter(p => p.category === "men's clothing" || p.category === "women's clothing")
				.map(p => ({
					...p,
					stock: 10, // default stock
					badge: null, // optional
				}));

			return products.value;
		} catch (err) {
			console.error("Failed to fetch products:", err);
			error.value = err.message;
			products.value = [];
			return [];
		} finally {
			loadingFetch.value = false;
		}
	};

	const getProductById = id => products.value.find(p => p.id === id);

	const decreaseStock = async productId => {
		const product = getProductById(productId);
		if (!product) return { success: false, product: null, error: "Product not found" };
		if (product.stock <= 0)
			return { success: false, product, error: `${product.title} is out of stock` };

		product.stock--;

		// FakeStoreAPI is read-only for PUT, so we just simulate success
		return { success: true, product, error: null };
	};

	return {
		products,
		loadingFetch,
		error,
		fetchProducts,
		getProductById,
		decreaseStock,
	};
});
