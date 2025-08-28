<script setup lang="ts">
interface Props {
  isOpen: boolean
}

interface Emits {
  (e: 'close'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()

const imageErrors = ref<Record<number, boolean>>({})

const handleImageError = (event: Event, productId: number) => {
  imageErrors.value[productId] = true
}
</script>

<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 overflow-hidden"
    aria-labelledby="slide-over-title"
    role="dialog"
    aria-modal="true"
  >
    <!-- Background overlay -->
    <div
      class="absolute inset-0 overflow-hidden"
      @click="$emit('close')"
    >
      <div class="absolute inset-0 bg-gray-900 bg-opacity-50 backdrop-blur-sm transition-opacity"></div>
    </div>

    <div class="fixed inset-y-0 right-0 pl-10 max-w-full flex">
      <div class="w-screen max-w-md">
        <div class="h-full flex flex-col bg-white shadow-2xl">
          <!-- Header -->
          <div class="flex-1 py-6 overflow-y-auto px-6">
            <div class="flex items-start justify-between mb-8">
              <div class="flex items-center">
                <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center mr-3">
                  <img src="/shopping-cart-outline-svgrepo-com.svg" alt="Coș de cumpărături" class="w-6 h-6 text-white" />
                </div>
                                    <h2 class="text-2xl font-bold text-gray-900">Coșul de Cumpărături</h2>
              </div>
              <button
                @click="$emit('close')"
                class="ml-3 h-8 w-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors duration-200"
              >
                <svg
                  class="h-5 w-5 text-gray-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <!-- Cart Items -->
            <div class="flow-root">
              <!-- Empty Cart State -->
              <div v-if="cart.length === 0" class="text-center py-16">
                <div class="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-6">
                  <img src="/shopping-cart-outline-svgrepo-com.svg" alt="Coș gol" class="w-12 h-12 text-gray-400" />
                </div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Coșul tău este gol</h3>
                <p class="text-gray-500 mb-6">Adaugă produse pentru a începe să faci cumpărături</p>
                <button
                  @click="$emit('close')"
                  class="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors duration-200"
                >
                  <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
                  </svg>
                  Continuă cumpărăturile
                </button>
              </div>

              <!-- Cart Items List -->
              <ul v-if="cart.length > 0" class="-my-6 divide-y divide-gray-200">
                <li v-for="item in cart" :key="item.product.id" class="py-6 flex">
                  <div class="flex-shrink-0 w-24 h-24 relative">
                    <img
                      :src="item.product.image"
                      :alt="item.product.name"
                      class="w-full h-full object-cover rounded-lg shadow-md"
                      @error="handleImageError($event, item.product.id)"
                      :class="{ 'hidden': imageErrors[item.product.id] }"
                    />
                    <!-- Fallback Image for Cart -->
                    <div v-if="imageErrors[item.product.id]" class="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg">
                      <div class="text-center">
                        <svg class="w-8 h-8 text-gray-400 mx-auto mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p class="text-xs text-gray-500 font-medium truncate">{{ item.product.name }}</p>
                      </div>
                    </div>
                  </div>

                  <div class="ml-4 flex-1 flex flex-col min-w-0">
                    <div>
                      <div class="flex justify-between text-base font-medium text-gray-900">
                        <h3 class="text-lg font-semibold truncate max-w-32">{{ item.product.name }}</h3>
                        <p class="ml-4 text-lg font-bold text-primary-600 truncate">{{ (item.product.price * item.quantity).toFixed(2) }} Lei</p>
                      </div>
                      <p class="mt-1 text-sm text-gray-500 flex items-center">
                        <svg class="w-4 h-4 mr-1 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        <span class="truncate max-w-32">{{ item.product.manufacturer }}</span>
                      </p>
                    </div>
                    <div class="flex-1 flex items-end justify-between text-sm mt-4">
                      <div class="flex items-center space-x-3">
                        <label class="text-sm font-medium text-gray-700">Cant.:</label>
                        <select
                          :value="item.quantity"
                          @change="updateQuantity(item.product.id, parseInt($event.target.value))"
                          class="border-2 border-gray-200 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors duration-200"
                        >
                          <option v-for="qty in Math.min(10, item.product.stock)" :key="qty" :value="qty">
                            {{ qty }}
                          </option>
                        </select>
                      </div>

                      <button
                        @click="removeFromCart(item.product.id)"
                        class="text-red-600 hover:text-red-800 font-medium hover:bg-red-50 px-3 py-1 rounded-lg transition-colors duration-200"
                      >
                        Elimină
                      </button>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <!-- Footer with total and checkout -->
          <div v-if="cart.length > 0" class="border-t border-gray-200 py-6 px-6 bg-gray-50">
            <div class="flex justify-between text-lg font-bold text-gray-900 mb-2">
              <p>Total</p>
              <p class="text-2xl text-primary-600 truncate">{{ cartTotal.toFixed(2) }} Lei</p>
            </div>
            <p class="text-sm text-gray-600 mb-6">Transportul și taxele se calculează la finalizarea comenzii.</p>
            <div class="space-y-3">
              <button
                class="w-full bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <span class="flex items-center justify-center">
                  <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  Finalizează Comanda
                </span>
              </button>
              <button
                @click="$emit('close')"
                class="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-3 px-6 rounded-lg transition-colors duration-200"
              >
                Continuă Cumpărăturile
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


