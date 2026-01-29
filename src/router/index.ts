import { createRouter, createWebHistory } from 'vue-router'
import ProductListView from '../views/ProductListView.vue'
import ProductDetailView from '../views/ProductDetailView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/products' },
    { path: '/products', name: 'products', component: ProductListView },
    {
      path: '/products/:id',
      name: 'product-details',
      component: ProductDetailView,
      props: true,
    },
  ],
})

export default router
