<template>
  <div class="card">
    <img
      :src="selectedMovie.poster" :alt="selectedMovie.title">
    <div v-if="selectedMovie">
      <h3>{{selectedMovie.title}}</h3>
      <p>Release year: {{selectedMovie.year}}</p>
      <p>Rating: {{selectedMovie.rating}}</p>

    </div>
  </div>


</template>

<script setup>

import {useRoute} from "vue-router";
import {computed, ref} from "vue";
import {userFavoriteStore} from "@/stores/favoriteStore.js";

const route = useRoute()
const store = userFavoriteStore();

// const allFilms = ref([
//   {id: 1, title: 'Dune', year: 2021, rating: 7.8, poster : 'https://static.posters.cz/image/750/122815.jpg', fav:true},
//   {id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, poster :'https://m.media-amazon.com/images/I/71xDtUSyAKL._AC_UF1000,1000_QL80_.jpg', fav:false},
//   {id: 3, title: 'Interstellar', year: 2014, rating: 8.6, poster : 'https://m.media-amazon.com/images/I/71cy9EKPKrL.jpg',fav:false},
//   {id: 4, title: 'The Batman', year: 2022, rating: 7.8, poster:'https://static.posters.cz/image/750/124463.jpg',fav:false},
// ])

const allFilms = store.allFilms

const selectedMovie = computed(()=>{
  return allFilms.find(movie => movie.id === Number(route.params.movieId))
})


</script>
<style scoped>
.card {
  border: 1px solid darkblue;
  width: 50%;
  margin: 1rem auto;
  display: flex;
}

.card img{
  width:25%;
  margin: 1rem;
}
</style>
