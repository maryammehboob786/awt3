import { CartItem } from '@/types';

// In-memory cart storage (in production, use database or session storage)
let cart: CartItem[] = [];

export function getCart(): CartItem[] {
  return cart;
}

export function addToCart(item: CartItem): void {
  const existingItemIndex = cart.findIndex(
    (cartItem) => cartItem.product.id === item.product.id
  );

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += item.quantity;
  } else {
    cart.push(item);
  }
}

export function removeFromCart(productId: number): void {
  cart = cart.filter((item) => item.product.id !== productId);
}

export function updateCartItemQuantity(productId: number, quantity: number): void {
  const itemIndex = cart.findIndex((item) => item.product.id === productId);
  
  if (itemIndex > -1) {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      cart[itemIndex].quantity = quantity;
    }
  }
}

export function clearCart(): void {
  cart = [];
}

export function getCartTotal(): number {
  return cart.reduce((total, item) => {
    return total + (item.product.price * item.quantity);
  }, 0);
}
