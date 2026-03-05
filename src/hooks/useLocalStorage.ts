import { useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  // Initialize state with value from localStorage or fallback to initialValue
  const [value, setValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue; // SSR safety

    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      // If JSON parsing fails, fallback to initialValue
      return initialValue;
    }
  });

  // Setter supports both direct value and functional update (prev => newValue)
  const setStoredValue = (newValue: T | ((prev: T) => T)) => {
    const valueToStore = newValue instanceof Function ? newValue(value) : newValue;

    setValue(valueToStore); // Update React state

    // Save to localStorage
    try {
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch {
      // Ignore quota or storage errors
    }
  };

  return [value, setStoredValue] as const;
}