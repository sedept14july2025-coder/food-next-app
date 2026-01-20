"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function StaffOrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userId = localStorage.getItem("userId");

    if (!userId || !["staff", "admin"].includes(role)) {
      router.replace("/login");
      return;
    }

    loadOrders(userId);
  }, [router]);

  const loadOrders = async (userId) => {
    try {
      const res = await fetch(
        `https://food-delivery-api-three.vercel.app/orders/user/${userId}`
      );
      if (!res.ok) throw new Error("Failed to load orders");
      setOrders(await res.json());
    } catch {
      toast.error("Could not load orders");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen p-6">
      {/* Header */}
      <div className="mx-auto mb-8 flex max-w-4xl justify-between">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <Link href="/staff">
          <Button variant="outline">← Back</Button>
        </Link>
      </div>

      {/* Content */}
      {loading && (
        <p className="text-center text-muted-foreground">Loading...</p>
      )}

      {!loading && orders.length === 0 && (
        <p className="text-center text-muted-foreground">
          You have no orders
        </p>
      )}

      <div className="mx-auto grid max-w-4xl gap-6">
        {orders.map((order) => (
          <Card key={order._id}>
            <CardHeader>
              <CardTitle>
                Order #{order._id.slice(-6)}
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2">
              <p><strong>Items:</strong> {order.items.length}</p>

              <ul className="list-inside list-disc">
                {order.items.map((i, idx) => (
                  <li key={idx}>
                    {i.food_id?.name || "Item"} × {i.quantity}
                  </li>
                ))}
              </ul>

              <p>
                <strong>Total:</strong>{" "}
                ${order.totalPrice?.toFixed(2) || "0.00"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                <span className="capitalize">{order.status}</span>
              </p>

              <p className="text-sm text-muted-foreground">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
