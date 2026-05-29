/*
== ENTRY POINT GLOBAL ==
This file for:
    - register plugin global
    - import global css
    - setup global configuration
    - register global component
    - register global directive
    - dependency injection global
    - setup environment-based logic
    - setup global error handling
*/

import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import './services/http/interceptors/auth.interceptors'
import './services/http/interceptors/error.interceptor'


const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
