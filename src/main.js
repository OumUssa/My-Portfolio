import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'bootstrap/dist/css/bootstrap-reboot.min.css';
import './icons.css';

import App from './App.vue'
import router from './router'
import reveal from './directives/reveal.js'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.directive('reveal', reveal)

app.mount('#app')
