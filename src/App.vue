<template>
  <v-app>
    <v-app-bar color="primary" density="comfortable" flat>
      <v-app-bar-title>{{ t('appTitle') }}</v-app-bar-title>
      <v-spacer />
      <v-btn variant="text" @click="toggleLocale">
        {{ t('language') }}: {{ currentLocale.toUpperCase() }}
      </v-btn>
    </v-app-bar>

    <v-main>
      <v-container class="py-6">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { locale, t } = useI18n()
const currentLocale = computed(() => locale.value)

const toggleLocale = () => {
  locale.value = locale.value === 'en' ? 'dk' : 'en'
}
</script>
