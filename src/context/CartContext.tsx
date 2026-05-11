import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  id: number;
  name: string;
  price: number;
  image: string;
  quantity: number;
  weight: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: any, quantity: number, weight: string, price: number) => void;
  removeFromCart: (productId: number, weight: string) => void;
  updateQuantity: (productId: number, weight: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: any, quantity: number, weight: string, price: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id && item.weight === weight);
      if (existing) {
        return prev.map(item => 
          (item.id === product.id && item.weight === weight) ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...product, quantity, weight, price }];
    });
  };

  const removeFromCart = (productId: number, weight: string) => {
    setCart(prev => prev.filter(item => !(item.id === productId && item.weight === weight)));
  };

  const updateQuantity = (productId: number, weight: string, quantity: number) => {
    setCart(prev => prev.map(item => 
      (item.id === productId && item.weight === weight) ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => {
    return acc + (item.price * item.quantity);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartCount, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
}
