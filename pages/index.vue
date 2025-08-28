<script setup lang="ts">
import type { Product } from '../types'

useHead({
  title: 'Produse Alimentare Proaspete - Igor\'s Food',
  meta: [
    { name: 'description', content: 'Descoperă selecția noastră de produse alimentare proaspete, organice și de înaltă calitate. Cumpără fructe, legume, lactate și multe altele cu livrare rapidă.' },
    { property: 'og:title', content: 'Produse Alimentare Proaspete - Igor\'s Food' },
    { property: 'og:description', content: 'Descoperă selecția noastră de produse alimentare proaspete, organice și de înaltă calitate. Cumpără fructe, legume, lactate și multe altele cu livrare rapidă.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: 'Produse Alimentare Proaspete - Igor\'s Food' },
    { name: 'twitter:description', content: 'Descoperă selecția noastră de produse alimentare proaspete, organice și de înaltă calitate. Cumpără fructe, legume, lactate și multe altele cu livrare rapidă.' }
  ]
})

const { data: products, pending, error } = await useFetch('/api/products', {
  default: () => []
})

const isCartOpen = ref(false)

const openCart = () => {
  isCartOpen.value = true
}

const closeCart = () => {
  isCartOpen.value = false
}

const notification = ref({
  isVisible: false,
  message: '',
  productName: ''
})

const showNotification = (product: Product) => {
  notification.value = {
    isVisible: true,
    message: 'Adăugat cu succes în coș!',
    productName: product.name
  }
  
  setTimeout(() => {
    hideNotification()
  }, 3000)
}

const hideNotification = () => {
  notification.value.isVisible = false
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
    <!-- Full Page Loader Overlay -->
    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="pending" class="fixed inset-0 z-50 bg-white/95 backdrop-blur-sm flex items-center justify-center">
        <div class="text-center">
          <!-- Animated Logo -->
          <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full mb-8 animate-pulse">
            <svg class="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          
          <!-- Spinning Loader -->
          <div class="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-200 border-t-primary-600 mb-6"></div>
          
          <!-- Loading Text -->
          <h2 class="text-2xl font-bold text-gray-900 mb-3">Se încarcă Igor's Food</h2>
          <p class="text-lg text-gray-600 mb-6">Pregătim cele mai proaspete produse pentru tine...</p>
          
          <!-- Animated Dots -->
          <div class="flex justify-center space-x-2">
            <div class="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style="animation-delay: 0ms;"></div>
            <div class="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style="animation-delay: 150ms;"></div>
            <div class="w-3 h-3 bg-primary-500 rounded-full animate-bounce" style="animation-delay: 300ms;"></div>
          </div>
        </div>
      </div>
    </Transition>
    <!-- Header -->
    <Header @cart-toggle="openCart" />
    
    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Page Title -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full mb-6">
          <svg class="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        <h1 class="text-5xl font-bold text-gray-900 mb-6 bg-gradient-to-r from-gray-900 via-primary-700 to-gray-900 bg-clip-text text-transparent">
          Produse Alimentare Proaspete
        </h1>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Descoperă selecția noastră de produse alimentare proaspete, organice și de înaltă calitate livrate la ușa ta. 
          De la legume proaspete de la fermă până la lactate premium, aducem cele mai bune produse ale naturii pe masa ta.
        </p>
      </div>

      <!-- Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <ProductCard
          v-for="product in products"
          :key="product.id"
          :product="product"
          @add-to-cart="showNotification"
        />
      </div>



      <!-- Error State -->
      <div v-if="error" class="text-center py-16">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
          <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
        </div>
        <div class="text-red-600 text-xl font-medium mb-2">Eroare la încărcarea produselor</div>
        <p class="text-gray-600">{{ error.message }}</p>
      </div>
    </main>

    <!-- Footer -->
    <Footer />

    <!-- Cart Sidebar -->
    <Cart
      :is-open="isCartOpen"
      @close="closeCart"
    />

    <!-- Notification -->
    <Notification
      :is-visible="notification.isVisible"
      :message="notification.message"
      :product-name="notification.productName"
      @close="hideNotification"
    />
  </div>
</template>


