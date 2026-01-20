"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

export default function AddFoodPage() {
  const router = useRouter();

  const [food, setFood] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
  });

  const handleChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "https://food-delivery-api-three.vercel.app/foods",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(food),
        }
      );

      if (!res.ok) return toast.error("Failed to add food");

      toast.success("Food added successfully!");
      router.push("/admin/foods");
    } catch {
      toast.error("Error adding food");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center px-4">
          <Link href="/admin/foods">
            <Button variant="ghost">← Back</Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Card className="mx-auto max-w-lg">
          <CardHeader>
            <CardTitle className="text-center text-2xl font-bold">
              Add New Food
            </CardTitle>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Name</Label>
                <Input
                  name="name"
                  value={food.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label>Description</Label>
                <Input
                  name="description"
                  value={food.description}
                  onChange={handleChange}
                />
              </div>

              <div>
                <Label>Price</Label>
                <Input
                  name="price"
                  type="number"
                  value={food.price}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <Label>Image URL</Label>
                <Input
                  name="image"
                  value={food.image}
                  onChange={handleChange}
                />
              </div>

              <Button type="submit" className="w-full">
                Add Food
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
