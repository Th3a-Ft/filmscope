<template>
  <header class="film-app">
    <h1>{{ titre }}</h1>

  <SearchBar />
  </header>

  <HomeView />


</template>

<script setup>
import { ref } from 'vue'
import SearchBar from "@/components/SearchBar.vue";
import HomeView from "@/views/HomeView.vue";

const titre = ref('FilmScope')

</script>

<style scoped>
.film-app {
  font-family: Arial, sans-serif;
}
</style>
