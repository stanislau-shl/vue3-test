import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import 'vuetify/dist/vuetify.min.css'
import App from '@/App.vue'
import router from '@/app/router'
import { messages } from '@/app/i18n'
import '@/app/styles/index.css'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'dk',
  messages,
})

const vuetify = createVuetify({ components, directives })

createApp(App).use(createPinia()).use(router).use(i18n).use(vuetify).mount('#app')
