<template>
  <h2>My favorite movies</h2>
  <div v-if="favMovies.length===0">
    <p>Aucun film ajouté au favoris</p>

  </div>

  <div v-else>
  <FilmCard
    v-for="movie in favMovies" :key="movie.id"

    :movie="movie"

  />
  </div>


</template>

<script setup>
import { userFavoriteStore } from "@/stores/favoriteStore.js"
import FilmCard from "@/components/FilmCard.vue";
//import {computed, ref} from "vue";

// const allFilms = ref([
//   {id: 1, title: 'Dune', year: 2021, rating: 7.8, poster : 'https://static.posters.cz/image/750/122815.jpg', fav:true},
//   {id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, poster :'https://m.media-amazon.com/images/I/71xDtUSyAKL._AC_UF1000,1000_QL80_.jpg', fav:false},
//   {id: 3, title: 'Interstellar', year: 2014, rating: 8.6, poster : 'https://m.media-amazon.com/images/I/71cy9EKPKrL.jpg',fav:false},
//   {id: 4, title: 'The Batman', year: 2022, rating: 7.8, poster:'https://static.posters.cz/image/750/124463.jpg',fav:false},
// ])

// const favMovies = computed(()=>{
//   return allFilms.value.filter(film=>film.fav)
// })

const store = userFavoriteStore();
const favMovies = store.favMovies;

</script>

<style scoped>
h2{
  text-align: center;
}

</style>
