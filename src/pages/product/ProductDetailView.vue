<template>
  <div class="product-detail">
    <v-btn variant="text" :to="{ name: 'products' }" class="mb-4">
      {{ t('products.back') }}
    </v-btn>

    <v-card v-if="product" variant="outlined" class="detail-card">
      <v-img :src="product.image" height="220" cover class="detail-image" />
      <v-card-text class="detail-body">
        <div class="detail-title">{{ product.name }}</div>
        <div class="detail-price">{{ formatPrice(product.price) }}</div>

        <div class="detail-meta">
          <span class="text-medium-emphasis">{{ t('products.category') }}:</span>
          <span>{{ product.category }}</span>
        </div>
        <div class="detail-meta">
          <span class="text-medium-emphasis">{{ t('products.availability') }}:</span>
          <span :class="product.inStock ? 'text-success' : 'text-error'">
            {{ product.inStock ? t('products.inStock') : t('products.outOfStock') }}
          </span>
        </div>

        <div class="text-subtitle-2 mb-2">{{ t('products.description') }}</div>
        <p class="text-body-1">{{ product.description }}</p>
      </v-card-text>
    </v-card>

    <v-alert v-else type="error" variant="tonal">
      {{ t('products.notFound') }}
    </v-alert>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useProductsStore } from '@/entities/product/model/products'

const { t, locale } = useI18n()
const route = useRoute()
const store = useProductsStore()

const productId = computed(() => Number(route.params.id))
const product = computed(() => store.productById(productId.value))

const formatPrice = (price: number) =>
  new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'USD',
  }).format(price)
</script>

<style scoped>
.product-detail {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.detail-card {
  width: min(720px, 100%);
  background: #ffffff;
  border-color: #e0e0e0;
}

.detail-image {
  background: #f0f0f0;
}

.detail-body {
  display: grid;
  gap: 10px;
  padding: 20px 22px 24px;
}

.detail-title {
  font-size: 1.4rem;
  font-weight: 600;
  color: #1f2937;
}

.detail-price {
  font-size: 1.2rem;
  font-weight: 500;
  color: #4b5563;
}

.detail-meta {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
</style>
