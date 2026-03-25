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
              :title="film.title"
              :url_img="film.poster"
              :rating="film.rating"
              :year="film.year"
              :fav="film.fav"
            />
          </div>

          <hr>
        </div>

  </div>

  <FilmCard
    v-for="movie in allFilms" :key="movie.id"

    :id="movie.id"
    :title="movie.title"
    :rating="movie.rating"
    :year="movie.year"
    :url_img="movie.poster"
    :fav="movie.fav"
  />

</template>

<script setup>
import {computed, ref} from 'vue'
import FilmCard from "@/components/FilmCard.vue";
import SearchBar from "@/components/SearchBar.vue";

const searchQuery = ref()

const allFilms = ref([
  {id: 1, title: 'Dune', year: 2021, rating: 7.8, poster : 'https://static.posters.cz/image/750/122815.jpg', fav:true},
  {id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, poster :'https://m.media-amazon.com/images/I/71xDtUSyAKL._AC_UF1000,1000_QL80_.jpg', fav:false},
  {id: 3, title: 'Interstellar', year: 2014, rating: 8.6, poster : 'https://m.media-amazon.com/images/I/71cy9EKPKrL.jpg',fav:false},
  {id: 4, title: 'The Batman', year: 2022, rating: 7.8, poster:'https://static.posters.cz/image/750/124463.jpg',fav:false},
])

const filteredFilms = computed(() => {
  if (!searchQuery.value) return allFilms.value
  return allFilms.value.filter(film =>
    film.title.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

</script>
