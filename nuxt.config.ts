<<<<<<< HEAD
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/tailwindcss'],
  components: true,

  app: {
    head: {
      titleTemplate: 'Proyecto 1 - Rodolfo Cuevas Jimenez / Maria Salas Gonzalez',

      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Meta description' }
      ],

      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Raleway:400,300,600' },
        { rel: 'stylesheet', href: '/css/normalize.css' },
        { rel: 'stylesheet', href: '/css/skeleton.css' },

        // ⭐ Snipcart CSS
        { rel: 'stylesheet', href: 'https://cdn.snipcart.com/themes/v3.3.3/default/snipcart.css' }
      ],

      script: [
        // ⭐ Snipcart JS
        {
          src: 'https://cdn.snipcart.com/themes/v3.3.3/default/snipcart.js',
          async: true
        }
      ]
    }
  },

  nitro: {
    preset: 'static',
    output: {
      publicDir: 'dist'
    }
  }
})
=======
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  modules: ['@nuxt/content', '@nuxtjs/tailwindcss'],
  components: true,
  app: {
    head: {
      titleTemplate: 'Proyecto 1 - Rodolfo Cuevas Jimenez / Maria Salas Gonzalez ',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Meta description' }
      ],
      link: [
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css?family=Raleway:400,300,600' },
        { rel: 'stylesheet', href: '/css/normalize.css' },
        { rel: 'stylesheet', href: '/css/skeleton.css' }
      ]
    }
  },
  nitro: {
    preset: 'static',
    output: {
      publicDir: 'dist' // carpeta final para archivos estáticos
    }
  }
})
>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
