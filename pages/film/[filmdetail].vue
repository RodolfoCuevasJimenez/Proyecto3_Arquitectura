<<<<<<< HEAD
<template>
  <div class="p-6 container mx-auto">
    <h1 class="text-3xl font-extrabold text-center text-purple-700 mb-6">
      🎬 {{ film.título }}
    </h1>

    <!-- Contenedor de portada y datos -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      
      <!-- Imagen de portada -->
      <img
        v-if="film.imagen_portada"
        :src="film.imagen_portada"
        :alt="film.título"
        class="w-64 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-64 h-96 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin imagen</span>
      </div>

      <!-- Información -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-4"><strong>Año:</strong> {{ film.año }}</p>
        <p class="text-lg text-gray-700 mb-4"><strong>Duración:</strong> {{ film.duración }}</p>
        <p class="text-lg text-gray-700 mb-4"><strong>Calificación:</strong> ⭐ {{ film.calificación }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Sinopsis:</strong> {{ film.sinopsis }}</p>

        <!-- Precio -->
        <p class="text-2xl font-bold text-pink-600 mb-4">
          ₡ {{ film.precio }}
        </p>

        <!-- Enlaces + Snipcart -->
        <div class="mt-6 space-x-4">
          <NuxtLink
            :to="`/director/${film.director_id}`"
            class="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600 transition"
          >
            Ver Director
          </NuxtLink>

          <NuxtLink
            :to="`/studio/${film.estudio_id}`"
            class="px-4 py-2 bg-green-500 text-white rounded shadow hover:bg-green-600 transition"
          >
            Ver Estudio
          </NuxtLink>

          <!-- BOTÓN SNIPCART -->
          <button
            class="snipcart-add-item mt-4 px-4 py-2 bg-pink-600 text-white rounded hover:bg-pink-700"
            :data-item-id="film.id"
            :data-item-name="film.título"
            :data-item-price="film.precio"
            :data-item-url="`/film/${film.id}`"
            :data-item-description="film.sinopsis"
            :data-item-image="film.imagen_portada"
          >
            🛒 Agregar al carrito
          </button>
        </div>
      </div>
    </div>

    <!-- Botón para volver -->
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

const route = useRoute()

// Traer películas con PRECIO incluido
const films = await queryContent('/films')
  .only([
    'id',
    'título',
    'año',
    'duración',
    'sinopsis',
    'calificación',
    'imagen_portada',
    'estudio_id',
    'director_id',
    'precio'              // ← AÑADIMOS PRECIO
  ])
  .find()

// Convertimos ID porque route.params.filmdetail es string
const filmId = route.params.filmdetail
const film = films.find(f => String(f.id) === String(filmId))
</script>
=======
<template>
  <div class="p-6 container mx-auto">
    <h1 class="text-3xl font-extrabold text-center text-purple-700 mb-6">
      🎬 {{ film.título }}
    </h1>

    <!-- Contenedor de portada y datos -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      
      <!-- Imagen de portada -->
      <img
        v-if="film.imagen_portada"
        :src="film.imagen_portada"
        :alt="film.título"
        class="w-64 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-64 h-96 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin imagen</span>
      </div>

      <!-- Información -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-4"><strong>Año:</strong> {{ film.año }}</p>
        <p class="text-lg text-gray-700 mb-4"><strong>Duración:</strong> {{ film.duración }}</p>
        <p class="text-lg text-gray-700 mb-4"><strong>Calificación:</strong> ⭐ {{ film.calificación }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Sinopsis:</strong> {{ film.sinopsis }}</p>

        <!-- Enlaces a director y estudio -->
        <div class="mt-6 space-x-4">
          <NuxtLink
            :to="`/director/${film.director_id}`"
            class="px-4 py-2 bg-blue-500 text-white rounded shadow hover:bg-blue-600 transition"
          >
            Ver Director
          </NuxtLink>

          <NuxtLink
            :to="`/studio/${film.estudio_id}`"
            class="px-4 py-2 bg-green-500 text-white rounded shadow hover:bg-green-600 transition"
          >
            Ver Estudio
          </NuxtLink>
        </div>
      </div>
    </div>
     <!-- Botón para volver al catálogo -->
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
  const route = useRoute()

  // Traer todas las películas
  const films = await queryContent('/films')
    .only(['id', 'título', 'año', 'duración', 'sinopsis', 'calificación', 'imagen_portada', 'estudio_id', 'director_id'])
    .find()

  // Buscar la película según el id del route
  const filmId = route.params.filmdetail
  const film = films.find(f => f.id === filmId)
</script>
>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
