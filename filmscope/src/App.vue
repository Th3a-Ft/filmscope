<template>
  <header class="film-app">
    <h1>{{ titre }}</h1>
    <AppNavBar />

  </header>

  <RouterView/>


</template>

<script setup>
import {ref} from 'vue'
import AppNavBar from "@/components/AppNavBar.vue";

const titre = ref('FilmScope')

</script>

<style scoped>
.film-app {
  font-family: Arial, sans-serif;
}


</style>
