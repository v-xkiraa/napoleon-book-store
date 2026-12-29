import { useEffect, useState } from "react";

export function useLocalStorage(key, clean) {
  const [value, setValue] = useState(() => {
    try {
      return clean(JSON.parse(localStorage.getItem(key)));
    } catch {
      return clean(null);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch { }
  }, [key, value]);

  return [value, setValue];
}
