<template>
  <div>
    <nav class="w-full p-4 bg-pink-600 text-white flex justify-between items-center">
      <NuxtLink to="/" class="text-2xl font-bold">Catálogo Animado</NuxtLink>
    </nav>
    <NuxtPage />

    <div
      hidden
      id="snipcart"
      data-api-key="ZTUwZWFkZmQtMjIzYS00OGJiLThlZDEtMGM2Mjg3ZGE0MTJiNjM4OTkwMjk4ODQ5NDg0OTE0"
      data-currency="CRC"
    ></div>
  </div>
</template>

<script setup>
import { useHead } from '#imports'

useHead({
  link: [
    {
      rel: 'stylesheet',
      href: 'https://cdn.snipcart.com/themes/v3.6.0/default/snipcart.css'
    }
  ],
  script: [
    {
      src: 'https://cdn.snipcart.com/themes/v3.6.0/default/snipcart.js',
      async: true
    }
  ]
})
</script>