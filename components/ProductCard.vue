<script setup lang="ts">
import type { Product } from '../types'

interface Props {
  product: Product
}

interface Emits {
  (e: 'add-to-cart', product: Product): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()
const { addToCart: addToCartAction } = useCart()

const selectedQuantity = ref(1)
const imageError = ref(false)

const handleImageError = () => {
  imageError.value = true
}

const addToCart = () => {
  addToCartAction(props.product, selectedQuantity.value)
  emit('add-to-cart', props.product)
  selectedQuantity.value = 1 
}
</script>

<template>
  <div class="card group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 h-full flex flex-col">
    <!-- Product Image -->
    <div class="aspect-w-1 aspect-h-1 w-full overflow-hidden rounded-t-lg bg-gradient-to-br from-gray-50 to-gray-100 relative">
      <img
        :src="product.image"
        :alt="product.name"
        class="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        @error="handleImageError"
        :class="{ 'hidden': imageError }"
      />
      <!-- Fallback Image -->
      <div v-if="imageError" class="h-full w-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
        <div class="text-center">
          <svg class="w-16 h-16 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p class="text-sm text-gray-500 font-medium">{{ product.name }}</p>
        </div>
      </div>
      <!-- Stock Badge -->
      <div class="absolute top-2 right-2">
        <span
          :class="product.stock > 0 ? 'bg-green-500' : 'bg-red-500'"
          class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium text-white"
        >
          {{ product.stock > 0 ? `${product.stock} în stoc` : 'Stoc epuizat' }}
        </span>
      </div>
    </div>

    <!-- Product Info -->
    <div class="p-6 flex-1 flex flex-col">
      <!-- Product Name and Price -->
      <div class="mb-3">
        <h3 class="text-xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-200 mb-2 leading-tight truncate">
          {{ product.name }}
        </h3>
        <div class="text-lg font-semibold text-primary-600">
          {{ product.price.toFixed(2) }} Lei
        </div>
      </div>

      <!-- Rating -->
      <div class="flex items-center mb-3">
        <div class="flex items-center">
          <template v-for="star in 5" :key="star">
            <svg
              :class="star <= product.rating ? 'text-yellow-400' : 'text-gray-300'"
              class="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </template>
        </div>
        <span class="ml-2 text-sm font-medium text-gray-600">({{ product.rating }})</span>
      </div>

      <!-- Manufacturer -->
      <div class="text-sm text-gray-600 mb-4">
        <p class="flex items-center">
          <svg class="w-4 h-4 mr-1 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
          {{ product.manufacturer }}
        </p>
      </div>

      <!-- Add to Cart Section - This will be pushed to the bottom -->
      <div class="space-y-4 mt-auto">
        <div class="flex items-center space-x-3">
          <label class="text-sm font-semibold text-gray-700">Cantitate:</label>
          <select
            v-model="selectedQuantity"
            class="border-2 border-gray-200 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
          >
            <option v-for="qty in Math.min(5, product.stock)" :key="qty" :value="qty">
              {{ qty }}
            </option>
          </select>
        </div>

        <button
          @click="addToCart"
          :disabled="product.stock === 0"
          class="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg hover:shadow-xl"
        >
          <span v-if="product.stock === 0" class="flex items-center justify-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
            Stoc Epuizat
          </span>
          <span v-else class="flex items-center justify-center">
                                <img src="/shopping-cart-outline-svgrepo-com.svg" alt="Coș de cumpărături" class="w-5 h-5 mr-2" />
            Adaugă în Coș
          </span>
        </button>
      </div>
    </div>
  </div>
</template>



<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
