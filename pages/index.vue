<<<<<<< HEAD
<template>
  <div class="p-6 container mx-auto text-center">
    <h1 class="text-4xl font-extrabold mb-3">🎬 ¡Bienvenido al Catálogo de Películas Animadas!</h1>
    <h2 class="text-xl text-purple-700 mb-6">Explora los mundos mágicos de la animación</h2>
    <p class="text-base text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
      Sumérgete en un universo lleno de aventuras, fantasía y personajes inolvidables. 
      Este catálogo incluye solo películas animadas, desde clásicos que marcaron generaciones hasta los éxitos más recientes. 
      Haz click en cualquier título para descubrir detalles como sinopsis, director, estudio y calificación. 
      ¡Prepárate para explorar historias que te harán reír, llorar y soñar!
    </p>

    <!-- Lista de películas-->
    <ul class="grid grid-cols-2 md:grid-cols-3 gap-6 justify-center">
      <li v-for="film in films" :key="film.id">
        <NuxtLink
          :to="`/film/${film.id}`"
          class="block p-4 border rounded-lg shadow hover:bg-pink-50 transition font-semibold text-lg"
        >
          {{ film.título }}
        </NuxtLink>
      </li>
    </ul>
  </div>
  <div>
      <utteranc/>
  </div>
</template>

<script setup>
const films = await queryContent('/films')
  .only(['id', 'título', 'director_id', 'estudio_id'])
  .find()
</script>

=======
<template>
  <div class="p-6 container mx-auto text-center">
    <h1 class="text-4xl font-extrabold mb-3">🎬 ¡Bienvenido al Catálogo de Películas Animadas!</h1>
    <h2 class="text-xl text-purple-700 mb-6">Explora los mundos mágicos de la animación</h2>
    <p class="text-base text-gray-700 max-w-3xl mx-auto mb-8 leading-relaxed">
      Sumérgete en un universo lleno de aventuras, fantasía y personajes inolvidables. 
      Este catálogo incluye solo películas animadas, desde clásicos que marcaron generaciones hasta los éxitos más recientes. 
      Haz click en cualquier título para descubrir detalles como sinopsis, director, estudio y calificación. 
      ¡Prepárate para explorar historias que te harán reír, llorar y soñar!
    </p>

    <!-- Lista de películas-->
    <ul class="grid grid-cols-2 md:grid-cols-3 gap-6 justify-center">
      <li v-for="film in films" :key="film.id">
        <NuxtLink
          :to="`/film/${film.id}`"
          class="block p-4 border rounded-lg shadow hover:bg-pink-50 transition font-semibold text-lg"
        >
          {{ film.título }}
        </NuxtLink>
      </li>
    </ul>
  </div>
  <div>
      <utteranc/>
  </div>
</template>

<script setup>
const films = await queryContent('/films')
  .only(['id', 'título', 'director_id', 'estudio_id'])
  .find()
</script>

>>>>>>> d52016aa3686dd81cb2826d0603659c9a89fea3d
