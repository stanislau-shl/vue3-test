import { createRouter, createWebHistory } from 'vue-router'
const ProductListView = () => import('@/pages/catalog/ProductListView.vue')
const ProductDetailView = () => import('@/pages/product/ProductDetailView.vue')
const AdminLoginView = () => import('@/pages/admin/AdminLoginView.vue')
const NotFoundView = () => import('@/pages/not-found/NotFoundView.vue')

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
    {
      path: '/admin/login',
      name: 'admin-login',
      component: AdminLoginView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],
})

export default router
