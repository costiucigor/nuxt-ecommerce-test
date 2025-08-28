<script setup lang="ts">
const { cartItemCount } = useCart()

const emit = defineEmits<{
  'cart-toggle': [value: boolean]
}>()

const toggleCart = () => {
  emit('cart-toggle', true)
}
</script>


<template>
  <header class="sticky top-0 z-50 bg-white/20 backdrop-blur-md shadow-lg border-b border-white/30">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <h1 class="text-2xl font-bold text-primary-600">Igor's Food</h1>
          </div>
        </div>

        <!-- Cart Icon with Badge -->
        <div class="relative">
          <button
            @click="toggleCart"
            class="relative p-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
            aria-label="Shopping cart"
          >
                          <img src="/shopping-cart-outline-svgrepo-com.svg" alt="Coș de cumpărături" class="w-6 h-6" style="background: none;" />
            
            <!-- Cart Badge -->
            <div
              v-if="cartItemCount > 0"
              class="absolute -top-1 -right-1 bg-white text-red-500 text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium shadow-md"
            >
              {{ cartItemCount }}
            </div>
          </button>
        </div>
      </div>
    </div>
  </header>
</template>

