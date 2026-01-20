"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StaffPage() {
  const router = useRouter();
  const [foods, setFoods] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if (!["staff", "admin"].includes(role) || !userId) {
      router.replace("/login");
      return;
    }

    fetchFoods();
    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, [router]);

  const fetchFoods = async () => {
    try {
      const res = await fetch("https://food-delivery-api-three.vercel.app/foods");
      setFoods(await res.json());
    } catch {
      toast.error("Failed to load foods");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (food) => {
    const updated = [...cart];
    const item = updated.find((i) => i._id === food._id);

    item ? (item.quantity += 1) : updated.push({ ...food, quantity: 1 });

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const logout = () => {
    ["role", "userId", "cart"].forEach((k) => localStorage.removeItem(k));
    router.replace("/login");
  };

  const cartCount = cart.reduce((t, i) => t + i.quantity, 0);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 border-b bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <h1 className="text-xl font-bold">FoodHub</h1>

          <div className="flex gap-3">
            <Button
              size="icon"
              variant="outline"
              className="relative"
              onClick={() => router.push("/staff/cart")}
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-xs text-white flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Button>

            <Link href="/staff/orders">
              <Button variant="outline">My Orders</Button>
            </Link>

            <Button variant="destructive" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-6 py-10">
        <h2 className="mb-8 text-center text-3xl font-bold">Available Foods</h2>

        {loading && <p className="text-center">Loading...</p>}

        {!loading && foods.length === 0 && (
          <p className="text-center">No foods available</p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {foods.map((food) => (
            <Card key={food._id}>
              <img
                src={food.image || ""}
                alt={food.name}
                className="h-40 w-full object-cover bg-muted"
              />

              <CardContent className="p-4">
                <h3 className="font-bold">{food.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {food.description || "No description"}
                </p>

                <p className="mt-2 font-bold text-primary">
                  ${food.price?.toFixed(2)}
                </p>

                <Button className="mt-3 w-full" onClick={() => addToCart(food)}>
                  + Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}