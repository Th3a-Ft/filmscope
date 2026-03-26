<template>
  <div>
  <SearchBar
    v-model="searchQuery"
  />

    <div v-if="searchQuery">
          <p>{{ filteredFilms.length }} film(s) trouvé(s)</p>

          <div v-if="filteredFilms.length === 0">
            Aucun résultat pour "{{ searchQuery }}"
          </div>

          <div v-for="film in filteredFilms" :key="film.id">
            <FilmCard
              :movie="film" />
          </div>

          <hr>
        </div>

  </div>
  <FilmCard
    v-for="movie in popularFilms" :key="movie.id"
    :movie="movie"
    />

</template>

<script setup>
import {computed, onMounted, ref} from 'vue'
import FilmCard from "@/components/FilmCard.vue";
import SearchBar from "@/components/SearchBar.vue";
import {userFavoriteStore} from "@/stores/favoriteStore.js";
import {getPopularFilms} from "@/services/tmdbService.js";
import {logTree} from "vue-router/dist/options-C2ZrRwqO.cjs";

//stocke les résultats de l'API
const popularFilms=ref([])
const isLoading=ref(false)
const error=ref(null)

const searchQuery = ref()
const store = userFavoriteStore();
const allFilms = store.allFilms

const filteredFilms = computed(() => {
  if (!searchQuery.value) return allFilms
  return allFilms.filter(film =>
    film.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const fetchPopularFilms = async () => {
  isLoading.value = true;
  error.value = null;
  try {
    popularFilms.value = await getPopularFilms();
    console.log("gyfg"+popularFilms.value)
  } catch (e) {
    error.value = e.message;
  } finally {
    isLoading.value = false;
  }
};

onMounted(fetchPopularFilms);

</script>
