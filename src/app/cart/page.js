"use client";

import { useState } from "react";
import Cart from "@/components/Cart/Cart";
import products from "@/components/Cart/products.json";

export default function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <main style={{ paddingLeft: "100px" }}>
      <h1>Add to Cart</h1>

      <div>
        {products.map((product) => (
          <div key={product.id}>
            <h2>{product.name}</h2>

            <p>₹{product.price}</p>

            <button
              type='button'
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <Cart
        items={cartItems}
        count={cartCount}
        isOpen={isOpen}
        onToggle={() => setIsOpen((current) => !current)}
      />
    </main>
  );
}
