<template>
  <div class="admin-login">
    <div class="admin-card">
      <h1 class="text-h5 mb-3">Admin login</h1>
      <p class="text-body-2 text-medium-emphasis mb-6">
        Sign in to manage products, categories, and orders.
      </p>

      <v-text-field label="Email" type="email" variant="outlined" />
      <v-text-field label="Password" type="password" variant="outlined" />

      <v-btn color="primary" class="mt-2" block>Sign in</v-btn>
    </div>
  </div>
</template>

<style scoped>
.admin-login {
  display: flex;
  justify-content: center;
  padding: 24px 12px 40px;
}

.admin-card {
  width: min(420px, 100%);
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 16px;
  padding: 24px;
  display: grid;
  gap: 12px;
}
</style>
