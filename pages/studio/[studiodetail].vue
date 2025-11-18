<<<<<<< HEAD
<template>
  <div class="p-6 container mx-auto">
    <!-- Nombre del estudio -->
    <h1 class="text-3xl font-extrabold text-center text-blue-700 mb-6">
      🎬 {{ studio.nombre }}
    </h1>

    <!-- Info del estudio -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      <!-- Logo o imagen -->
      <img
        v-if="studio.imagen_sede"
        :src="studio.imagen_sede"
        :alt="studio.nombre"
        class="w-56 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-56 h-72 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin imagen</span>
      </div>

      <!-- Datos -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-2"><strong>Fundación:</strong> {{ studio.fecha_fundación || 'Desconocida' }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Fundadores:</strong> {{ studio.fundadores }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Industria:</strong> {{ studio.industria }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Premios:</strong> {{ studio.premios }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Biografía:</strong> {{ studio.biografía }}</p>
      </div>
    </div>

    <!-- Lista de películas -->
    <div class="mt-10">
      <h2 class="text-2xl font-bold mb-4 text-gray-800">🎥 Películas producidas por {{ studio.nombre }}</h2>
      <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li v-for="film in filmsByStudio" :key="film.id">
          <NuxtLink
            :to="`/film/${film.id}`"
            class="block p-4 border rounded-lg shadow hover:bg-blue-50 transition font-semibold"
          >
            {{ film.título }}
          </NuxtLink>
        </li>
      </ul>
      <p v-if="filmsByStudio.length === 0" class="text-gray-500 italic mt-2">No hay películas registradas para este estudio.</p>
    </div>

    <!-- Botón de regreso -->
    <div class="text-center mt-10">
      <NuxtLink
        to="/"
        class="inline-block px-6 py-3 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
      >
        ← Volver al Catálogo
      </NuxtLink>
    </div>
    <div>
      <utteranc/>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { queryContent, createError } from '#imports'

const route = useRoute()
const id = route.params.studiodetail  // string que coincide con tu JSON

// Obtener estudio
const studio = await queryContent('/studios').where({ id }).findOne()

if (!studio) {
  throw createError({ statusCode: 404, statusMessage: 'Estudio no encontrado' })
}

// Obtener todas las películas y filtrar por estudio_id
const allFilms = await queryContent('/films').find()
const filmsByStudio = allFilms.filter(film => film.estudio_id === id)
=======
<template>
  <div class="p-6 container mx-auto">
    <!-- Nombre del estudio -->
    <h1 class="text-3xl font-extrabold text-center text-blue-700 mb-6">
      🎬 {{ studio.nombre }}
    </h1>

    <!-- Info del estudio -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      <!-- Logo o imagen -->
      <img
        v-if="studio.imagen_sede"
        :src="studio.imagen_sede"
        :alt="studio.nombre"
        class="w-56 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-56 h-72 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin imagen</span>
      </div>

      <!-- Datos -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-2"><strong>Fundación:</strong> {{ studio.fecha_fundación || 'Desconocida' }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Fundadores:</strong> {{ studio.fundadores }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Industria:</strong> {{ studio.industria }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Premios:</strong> {{ studio.premios }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Biografía:</strong> {{ studio.biografía }}</p>
      </div>
    </div>

    <!-- Lista de películas -->
    <div class="mt-10">
      <h2 class="text-2xl font-bold mb-4 text-gray-800">🎥 Películas producidas por {{ studio.nombre }}</h2>
      <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li v-for="film in filmsByStudio" :key="film.id">
          <NuxtLink
            :to="`/film/${film.id}`"
            class="block p-4 border rounded-lg shadow hover:bg-blue-50 transition font-semibold"
          >
            {{ film.título }}
          </NuxtLink>
        </li>
      </ul>
      <p v-if="filmsByStudio.length === 0" class="text-gray-500 italic mt-2">No hay películas registradas para este estudio.</p>
    </div>

    <!-- Botón de regreso -->
    <div class="text-center mt-10">
      <NuxtLink
        to="/"
        class="inline-block px-6 py-3 bg-purple-600 text-white rounded-full shadow hover:bg-purple-700 transition"
      >
        ← Volver al Catálogo
      </NuxtLink>
    </div>
    <div>
      <utteranc/>
    </div>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { queryContent, createError } from '#imports'

const route = useRoute()
const id = route.params.studiodetail  // string que coincide con tu JSON

// Obtener estudio
const studio = await queryContent('/studios').where({ id }).findOne()

if (!studio) {
  throw createError({ statusCode: 404, statusMessage: 'Estudio no encontrado' })
}

// Obtener todas las películas y filtrar por estudio_id
const allFilms = await queryContent('/films').find()
const filmsByStudio = allFilms.filter(film => film.estudio_id === id)
>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
</script>