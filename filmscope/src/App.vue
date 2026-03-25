<template>
  <header class="film-app">
    <h1>{{ titre }}</h1>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/fav">Fav movies</router-link>
    </nav>
  </header>

  <RouterView/>


</template>

<script setup>
import {ref} from 'vue'
import SearchBar from "@/components/SearchBar.vue";

const titre = ref('FilmScope')

</script>

<style scoped>
.film-app {
  font-family: Arial, sans-serif;
}

nav {
  text-align: center;
}

nav a {
  padding: 1rem;
}
</style>
