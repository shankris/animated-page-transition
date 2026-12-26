"use client";

import { useEffect, useRef, useState } from "react";
import { ShoppingCart, X } from "lucide-react";
import styles from "./Cart.module.css";

export default function Cart({ items, count, isOpen, onToggle }) {
  const [previousCount, setPreviousCount] = useState(count);
  const [isCountUpdating, setIsCountUpdating] = useState(false);

  const updateTimeout = useRef(null);

  useEffect(() => {
    if (count > 0 && previousCount !== count) {
      setIsCountUpdating(true);

      clearTimeout(updateTimeout.current);

      updateTimeout.current = setTimeout(() => {
        setIsCountUpdating(false);
      }, 300);
    }

    setPreviousCount(count);

    return () => {
      clearTimeout(updateTimeout.current);
    };
  }, [count, previousCount]);

  const isVisible = count > 0;

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div
      className={`
        ${styles.cart}
        ${isVisible ? styles.cartVisible : ""}
        ${isOpen ? styles.cartOpen : ""}
      `}
    >
      {/* Dark overlay */}
      <div className={styles.cartOverlay} />

      {/* Cart content */}
      <div className={styles.cartContent}>
        <div className={styles.cartLayout}>
          {/* Header */}
          <div className={styles.cartHeader}>
            <h2>Your Cart</h2>
          </div>

          {/* Products */}
          <div className={styles.cartBody}>
            <ul>
              {items.map((item, index) => (
                <li
                  key={item.id}
                  className={styles.cartProduct}
                  style={{
                    transitionDelay: `${0.2 + index * 0.1}s`,
                  }}
                >
                  <div className={styles.productDetails}>
                    <h3>{item.name}</h3>

                    <p className={styles.productQuantity}>Quantity: {item.quantity}</p>
                  </div>

                  <div className={styles.productPrice}>₹{item.price * item.quantity}</div>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer */}
          <div className={styles.cartFooter}>
            <div className={styles.cartTotal}>
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Cart trigger */}
      <button
        type='button'
        className={styles.cartTrigger}
        onClick={onToggle}
        aria-label={isOpen ? "Close cart" : "Open cart"}
      >
        <ShoppingCart className={styles.cartIcon} />

        <X className={styles.closeIcon} />

        {/* Quantity */}
        <span
          className={`
            ${styles.cartCount}
            ${isCountUpdating ? styles.cartCountUpdate : ""}
          `}
        >
          <span className={styles.countOld}>{previousCount}</span>

          <span className={styles.countNew}>{count}</span>
        </span>
      </button>
    </div>
  );
}
