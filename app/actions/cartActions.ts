'use server';

import { revalidatePath } from 'next/cache';
import { 
  addToCart as addToCartLib, 
  removeFromCart as removeFromCartLib,
  updateCartItemQuantity as updateCartItemQuantityLib,
  clearCart as clearCartLib,
  getCart,
  getCartTotal
} from '@/lib/cart';
import { products } from '@/lib/products';

export async function addToCart(productId: number, quantity: number = 1) {
  try {
    const product = products.find((p) => p.id === productId);
    
    if (!product) {
      return { success: false, message: 'Product not found' };
    }

    if (product.stock < quantity) {
      return { success: false, message: 'Insufficient stock' };
    }

    addToCartLib({ product, quantity });
    revalidatePath('/');
    revalidatePath('/cart');
    
    return { success: true, message: 'Product added to cart' };
  } catch (error) {
    console.error('Error adding to cart:', error);
    return { success: false, message: 'Failed to add product to cart' };
  }
}

export async function removeFromCart(productId: number) {
  try {
    removeFromCartLib(productId);
    revalidatePath('/cart');
    
    return { success: true, message: 'Product removed from cart' };
  } catch (error) {
    console.error('Error removing from cart:', error);
    return { success: false, message: 'Failed to remove product from cart' };
  }
}

export async function updateCartItemQuantity(productId: number, quantity: number) {
  try {
    const product = products.find((p) => p.id === productId);
    
    if (!product) {
      return { success: false, message: 'Product not found' };
    }

    if (quantity > product.stock) {
      return { success: false, message: 'Insufficient stock' };
    }

    updateCartItemQuantityLib(productId, quantity);
    revalidatePath('/cart');
    
    return { success: true, message: 'Cart updated' };
  } catch (error) {
    console.error('Error updating cart:', error);
    return { success: false, message: 'Failed to update cart' };
  }
}

export async function clearCart() {
  try {
    clearCartLib();
    revalidatePath('/cart');
    
    return { success: true, message: 'Cart cleared' };
  } catch (error) {
    console.error('Error clearing cart:', error);
    return { success: false, message: 'Failed to clear cart' };
  }
}

export async function getCartData() {
  try {
    const items = getCart();
    const total = getCartTotal();
    
    return { 
      success: true, 
      data: { items, total } 
    };
  } catch (error) {
    console.error('Error getting cart data:', error);
    return { success: false, message: 'Failed to get cart data' };
  }
}

export async function checkout() {
  try {
    const cart = getCart();
    
    if (cart.length === 0) {
      return { success: false, message: 'Cart is empty' };
    }

    // Simulate checkout process
    // In production, integrate with payment gateway
    const total = getCartTotal();
    const orderNumber = `ORD-${Date.now()}`;
    
    clearCartLib();
    revalidatePath('/');
    revalidatePath('/cart');
    
    return { 
      success: true, 
      message: 'Order placed successfully',
      orderNumber,
      total
    };
  } catch (error) {
    console.error('Error during checkout:', error);
    return { success: false, message: 'Checkout failed' };
  }
}
