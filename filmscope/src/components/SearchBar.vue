<template>
  <input v-model="searchQuery" placeholder="Rechercher un film..."/>
  <button @click="resetSearch">Reset search</button>

  <div v-if="searchQuery">
    <p>{{ filteredFilms.length }} film(s) trouvé(s)</p>

    <div v-if="filteredFilms.length === 0">
      Aucun résultat pour "{{ searchQuery }}"
    </div>

    <div v-for="film in filteredFilms" :key="film.id">

      <FilmCard
        :title="film.title"
        :url_img="film.poster"
        :rating="film.rating"
        :year="film.year"
      />
    </div>

    <hr>
  </div>
</template>

<script setup>
import {ref, computed} from 'vue'
import FilmCard from "@/components/FilmCard.vue";

const searchQuery = ref()

// Données mock pour le Jour 1
const allFilms = ref([
  {id: 1, title: 'Dune', year: 2021, rating: 7.8, poster : 'https://static.posters.cz/image/750/122815.jpg'},
  {id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, poster :'https://m.media-amazon.com/images/I/71xDtUSyAKL._AC_UF1000,1000_QL80_.jpg'},
  {id: 3, title: 'Interstellar', year: 2014, rating: 8.6, poster : 'https://m.media-amazon.com/images/I/71cy9EKPKrL.jpg'},
  {id: 4, title: 'The Batman', year: 2022, rating: 7.8, poster:'https://static.posters.cz/image/750/124463.jpg'},
])

const filteredFilms = computed(() => {
  if (!searchQuery.value) return allFilms.value
  return allFilms.value.filter(film =>
    film.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

defineEmits(["resetSearch"]);

function resetSearch() {
  searchQuery.value = "";
}

</script>


<style scoped>

hr {
  color:darkblue;
  width: 75%;
}

</style>
