"use client"; // Обязательно!

import { Product } from "@/types/product";
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export default function ProductList({ items }: { items: Product[] }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((product) => (
                <Card key={product.id} className="flex flex-col justify-between">
                    <CardHeader>
                        <CardTitle>{product.name}</CardTitle>
                        <span className="text-xs text-muted-foreground uppercase">{product.category}</span>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-500">{product.description}</p>
                        <p className="text-xl font-bold mt-4">{product.price.toLocaleString()} ₽</p>
                    </CardContent>
                    <CardFooter>
                        <div className={`text-sm ${product.inStock ? "text-green-600" : "text-red-500"}`}>
                            {product.inStock ? "● В наличии" : "○ Под заказ"}
                        </div>
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
