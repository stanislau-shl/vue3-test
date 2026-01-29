import { createRouter, createWebHistory } from 'vue-router'
const ProductListView = () => import('../views/ProductListView.vue')
const ProductDetailView = () => import('../views/ProductDetailView.vue')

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
