<template>
  <div class="product-page">
    <div class="product-header">
      <h1 class="text-h4">{{ t('products.title') }}</h1>
      <p class="text-body-2 text-medium-emphasis">
        {{ t('products.subtitle') }}
      </p>
    </div>

    <div class="product-grid" role="list">
      <v-card
        v-for="product in products"
        :key="product.id"
        class="product-card"
        variant="outlined"
        rounded="lg"
        :to="{ name: 'product-details', params: { id: product.id } }"
        role="listitem"
      >
        <v-img :src="product.image" height="160" cover class="product-image" />
        <v-card-text class="product-card-body">
          <div class="product-name">{{ product.name }}</div>
          <div class="product-price">{{ formatPrice(product.price) }}</div>
        </v-card-text>
      </v-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '@/entities/product/model/products'

const store = useProductsStore()
const products = computed(() => store.products)
const { t, locale } = useI18n()

const formatPrice = (price: number) =>
  new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'USD',
  }).format(price)
</script>

<style scoped>
.product-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.product-header {
  width: min(1040px, 100%);
  text-align: center;
  padding: 0 12px;
}

.product-grid {
  width: min(1040px, 100%);
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  padding: 0 12px 24px;
}

.product-card {
  background: #ffffff;
  border-color: #e0e0e0;
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 24px rgba(15, 15, 15, 0.12);
}

.product-image {
  background: #f0f0f0;
}

.product-card-body {
  display: grid;
  gap: 8px;
  text-align: center;
  padding: 16px 18px 18px;
}

.product-name {
  font-weight: 600;
  color: #1f2937;
}

.product-price {
  font-size: 1.05rem;
  font-weight: 500;
  color: #4b5563;
}

@media (max-width: 640px) {
  .product-grid {
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  }
}
</style>
