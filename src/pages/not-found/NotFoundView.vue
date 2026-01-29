<template>
  <div class="not-found">
    <div class="not-found-card">
      <div class="not-found-code">404</div>
      <h1 class="text-h5 mb-2">Page not found</h1>
      <p class="text-body-2 text-medium-emphasis mb-6">
        The page you are looking for does not exist.
      </p>
      <v-btn color="primary" :to="{ name: 'products' }">Back to catalog</v-btn>
    </div>
  </div>
</template>

<style scoped>
.not-found {
  display: flex;
  justify-content: center;
  padding: 32px 12px 48px;
}

.not-found-card {
  width: min(520px, 100%);
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 18px;
  padding: 28px;
  text-align: center;
  display: grid;
  gap: 8px;
}

.not-found-code {
  font-size: 3rem;
  font-weight: 700;
  color: #1f2937;
}
</style>
