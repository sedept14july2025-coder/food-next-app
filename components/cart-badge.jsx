"use client";

import { useEffect, useState } from "react";

export function CartBadge({ isLoggedIn }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isLoggedIn) {
      setCount(0);
      return;
    }

    const update = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      setCount(cart.length);
    };
    //listen update
    update();
    window.addEventListener("storage", update);

    return () => window.removeEventListener("storage", update);
  }, [isLoggedIn]);

  if (count === 0) return null;

  return (
    <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-xs text-white">
      {count}
    </span>
  );
}
