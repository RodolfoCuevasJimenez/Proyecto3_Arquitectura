<<<<<<< HEAD
<template>
  <div class="p-6 container mx-auto">
    <!-- Nombre del director -->
    <h1 class="text-3xl font-extrabold text-center text-blue-700 mb-6">
      🎬 {{ director.nombre }}
    </h1>

    <!-- Info del director -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      <!-- Retrato -->
      <img
        v-if="director.imagen_retrato"
        :src="director.imagen_retrato"
        :alt="director.nombre"
        class="w-56 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-56 h-72 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin foto</span>
      </div>

      <!-- Datos -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-2"><strong>Fecha de nacimiento:</strong> {{ director.fecha_nacimiento }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Nacionalidad:</strong> {{ director.nacionalidad }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Biografía:</strong> {{ director.biografía }}</p>
      </div>
    </div>

    <!-- Lista de películas -->
    <div class="mt-10">
      <h2 class="text-2xl font-bold mb-4 text-gray-800">🎥 Películas dirigidas por {{ director.nombre }}</h2>
      <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li v-for="film in filmsByDirector" :key="film.id">
          <NuxtLink
            :to="`/film/${film.id}`"
            class="block p-4 border rounded-lg shadow hover:bg-blue-50 transition font-semibold"
          >
            {{ film.título }}
          </NuxtLink>
        </li>
      </ul>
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

    const route = useRoute()
    const id = route.params.directordetail
    const director = await queryContent('/directors').where({ id }).findOne()

    if (!director) {
    throw createError({ statusCode: 404, statusMessage: 'Director no encontrado' })
    }

    // Cargar todas las películas y filtrar por director_id
    const allFilms = await queryContent('/films').find()
    const filmsByDirector = allFilms.filter(film => film.director_id === id)
</script>
=======
<template>
  <div class="p-6 container mx-auto">
    <!-- Nombre del director -->
    <h1 class="text-3xl font-extrabold text-center text-blue-700 mb-6">
      🎬 {{ director.nombre }}
    </h1>

    <!-- Info del director -->
    <div class="flex flex-col md:flex-row items-center gap-8">
      <!-- Retrato -->
      <img
        v-if="director.imagen_retrato"
        :src="director.imagen_retrato"
        :alt="director.nombre"
        class="w-56 h-auto rounded-lg shadow-lg border"
      />
      <div v-else class="w-56 h-72 flex items-center justify-center bg-gray-100 rounded-lg shadow">
        <span class="text-gray-500 italic">Sin foto</span>
      </div>

      <!-- Datos -->
      <div class="text-left max-w-xl">
        <p class="text-lg text-gray-700 mb-2"><strong>Fecha de nacimiento:</strong> {{ director.fecha_nacimiento }}</p>
        <p class="text-lg text-gray-700 mb-2"><strong>Nacionalidad:</strong> {{ director.nacionalidad }}</p>
        <p class="text-lg text-gray-700 mb-4 leading-relaxed"><strong>Biografía:</strong> {{ director.biografía }}</p>
      </div>
    </div>

    <!-- Lista de películas -->
    <div class="mt-10">
      <h2 class="text-2xl font-bold mb-4 text-gray-800">🎥 Películas dirigidas por {{ director.nombre }}</h2>
      <ul class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <li v-for="film in filmsByDirector" :key="film.id">
          <NuxtLink
            :to="`/film/${film.id}`"
            class="block p-4 border rounded-lg shadow hover:bg-blue-50 transition font-semibold"
          >
            {{ film.título }}
          </NuxtLink>
        </li>
      </ul>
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

    const route = useRoute()
    const id = route.params.directordetail
    const director = await queryContent('/directors').where({ id }).findOne()

    if (!director) {
    throw createError({ statusCode: 404, statusMessage: 'Director no encontrado' })
    }

    // Cargar todas las películas y filtrar por director_id
    const allFilms = await queryContent('/films').find()
    const filmsByDirector = allFilms.filter(film => film.director_id === id)
</script>
>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
