import { useEffect, useState } from "react";
import { api } from "../utils/api";

export function useFetch<T>(endpoint: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 useEffect(() => {
  const fetchData = async () => {
    try {
      const res = await api.get(endpoint);
      setData(res.data);
    } catch {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  fetchData();
}, [endpoint]);

  return { data, loading, error };
}