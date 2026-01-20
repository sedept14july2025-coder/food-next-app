"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StaffCartPage() {
  const router = useRouter();
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if (!userId || !["staff", "admin"].includes(role)) {
      router.replace("/login");
      return;
    }

    setCart(JSON.parse(localStorage.getItem("cart") || "[]"));
  }, [router]);

  const saveCart = (data) => {
    setCart(data);
    localStorage.setItem("cart", JSON.stringify(data));
  };

  const changeQty = (id, diff) => {
    saveCart(
      cart.map((i) =>
        i._id === id ? { ...i, quantity: Math.max(1, i.quantity + diff) } : i
      )
    );
  };

  const removeItem = (id) => {
    saveCart(cart.filter((i) => i._id !== id));
  };

  const checkout = async () => {
    if (!cart.length) return toast.error("Cart is empty");

    setLoading(true);

    try {
      const res = await fetch(
        "https://food-delivery-api-three.vercel.app/orders",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            user_id: localStorage.getItem("userId"),
            items: cart.map((i) => ({
              food_id: i._id,
              quantity: i.quantity,
            })),
          }),
        }
      );

      if (!res.ok) throw new Error("Order failed");

      saveCart([]);
      toast.success("Order placed!");
      router.push("/staff/orders");
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((t, i) => t + i.price * i.quantity, 0);

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mx-auto mb-8 flex max-w-4xl justify-between">
        <h1 className="text-3xl font-bold">Your Cart</h1>
        <Link href="/staff">
          <Button variant="outline">← Back</Button>
        </Link>
      </div>

      {/* Content */}
      {cart.length === 0 ? (
        <p className="text-center text-muted-foreground">Cart is empty</p>
      ) : (
        <div className="mx-auto max-w-3xl space-y-4">
          {cart.map((item) => (
            <Card key={item._id} className="flex justify-between p-4">
              <div>
                <h2 className="font-bold">{item.name}</h2>
                <p className="text-sm text-muted-foreground">
                  ${item.price.toFixed(2)}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={() => changeQty(item._id, -1)}>-</Button>
                  <span>{item.quantity}</span>
                  <Button size="sm" variant="outline" onClick={() => changeQty(item._id, 1)}>+</Button>
                  <Button size="sm" variant="destructive" onClick={() => removeItem(item._id)}>
                    Remove
                  </Button>
                </div>
              </div>

              <strong>
                ${(item.price * item.quantity).toFixed(2)}
              </strong>
            </Card>
          ))}

          <div className="flex justify-between border-t pt-4">
            <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
            <Button onClick={checkout} disabled={loading}>
              {loading ? "Processing..." : "Place Order"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
