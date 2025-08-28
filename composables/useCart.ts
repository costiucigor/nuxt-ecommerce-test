import { useCartStore } from '../stores/cart'

export const useCart = () => {
  const cartStore = useCartStore()
  
  // Load cart from localStorage on client side
  if (process.client) {
    cartStore.loadFromLocalStorage()
  }
  
  return {
    cart: computed(() => cartStore.cart),
    addToCart: cartStore.addToCart,
    removeFromCart: cartStore.removeFromCart,
    updateQuantity: cartStore.updateQuantity,
    clearCart: cartStore.clearCart,
    cartTotal: computed(() => cartStore.cartTotal),
    cartItemCount: computed(() => cartStore.cartItemCount)
  }
}



