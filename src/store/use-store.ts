"use client";

import { create } from "zustand";
import type { CartItem, Product } from "@/types/product";

type AddToCartOptions = {
  color: string;
  capacity: string;
};

type StoreState = {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isMobileMenuOpen: boolean;
  addToCart: (product: Product, options: AddToCartOptions) => void;
  removeFromCart: (slug: string, color: string, capacity: string) => void;
  setQuantity: (slug: string, color: string, capacity: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
};

const findCartIndex = (cart: CartItem[], slug: string, color: string, capacity: string) =>
  cart.findIndex((item) => item.slug === slug && item.color === color && item.capacity === capacity);

export const useStore = create<StoreState>((set) => ({
  cart: [],
  wishlist: [],
  isCartOpen: false,
  isMobileMenuOpen: false,
  addToCart: (product, options) =>
    set((state) => {
      const index = findCartIndex(state.cart, product.slug, options.color, options.capacity);

      if (index >= 0) {
        const cart = [...state.cart];
        cart[index] = { ...cart[index], quantity: cart[index].quantity + 1 };
        return { cart, isCartOpen: true };
      }

      return {
        cart: [
          ...state.cart,
          {
            slug: product.slug,
            name: product.name,
            subtitle: product.subtitle,
            image: product.images[0],
            price: product.price,
            compareAtPrice: product.compareAtPrice,
            color: options.color,
            capacity: options.capacity,
            quantity: 1,
          },
        ],
        isCartOpen: true,
      };
    }),
  removeFromCart: (slug, color, capacity) =>
    set((state) => ({
      cart: state.cart.filter((item) => !(item.slug === slug && item.color === color && item.capacity === capacity)),
    })),
  setQuantity: (slug, color, capacity, quantity) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.slug === slug && item.color === color && item.capacity === capacity ? { ...item, quantity } : item,
        )
        .filter((item) => item.quantity > 0),
    })),
  clearCart: () => set({ cart: [] }),
  toggleWishlist: (slug) =>
    set((state) => ({
      wishlist: state.wishlist.includes(slug) ? state.wishlist.filter((item) => item !== slug) : [...state.wishlist, slug],
    })),
  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  openMobileMenu: () => set({ isMobileMenuOpen: true }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),
}));
