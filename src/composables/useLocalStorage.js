import { ref, watch } from "vue";

/**
 * useLocalStorage - A composable for syncing reactive data with localStorage
 * @param {string} key - The localStorage key
 * @param {*} defaultValue - The default value if key doesn't exist
 * @returns {Ref} - A reactive ref synced with localStorage
 */

export function useLocalStorage(key, defaultValue) {
  // Initialize the ref with data from localStorage or default value
  const getInitialValue = () => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : defaultValue;
    } catch (error) {
      console.error(`Error reading from localStorage for key "${key}":`, error);
      return defaultValue;
    }
  };

  const data = ref(getInitialValue());

  // Watch the ref and sync it with localStorage
  watch(
    data,
    (newValue) => {
      try {
        localStorage.setItem(key, JSON.stringify(newValue));
      } catch (error) {
        console.error(`Error writing to localStorage for key "${key}":`, error);
      }
    },
    { deep: true },
  );

  return data;
}
