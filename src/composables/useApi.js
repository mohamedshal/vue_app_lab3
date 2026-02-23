import { ref } from "vue";


export function useApi(baseUrl) {
  const loading = ref(false);
  const error = ref(null);

 
  const getAll = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch(baseUrl);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data;
    } catch (err) {
      error.value = err.message;
      console.error("Error fetching data:", err);
      return [];
    } finally {
      loading.value = false;
    }
  };

  const getOne = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch(`${baseUrl}/${id}`);
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data;
    } catch (err) {
      error.value = err.message;
      console.error(`Error fetching item ${id}:`, err);
      return null;
    } finally {
      loading.value = false;
    }
  };

 
  const update = async (id, payload) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await fetch(`${baseUrl}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      return data;
    } catch (err) {
      error.value = err.message;
      console.error(`Error updating item ${id}:`, err);
      return null;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    error,
    getAll,
    getOne,
    update,
  };
}
