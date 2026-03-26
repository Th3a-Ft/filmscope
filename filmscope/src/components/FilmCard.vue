<template>
  <div class="card">
    <img
      :src="imgTMDB + movie.poster_path"
      :alt="movie.title"/>
    <div>
      <h2>{{ movie.title }}</h2>
      <p>{{ movie.year }}</p>
      <p>{{ movie.rating }}</p>
      <button @click="toggleFav(movie)">
        {{ store.isFavorite(movie.id) ? 'Remove from fav' : 'Add to fav' }}
      </button>
      <br>
      <router-link :to="`/movie-detail/${movie.id}`">More</router-link>

    </div>
  </div>
</template>

<script setup>
import {userFavoriteStore} from "@/stores/favoriteStore.js";

const imgTMDB = import.meta.env.VITE_TMDB_IMAGE_URL

const props = defineProps({
  movie: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(["addToFav"]);
const store = userFavoriteStore();

function toggleFav(film) {
  store.handleFavorite(film)
  // emit("addToFav", props.title);
}



</script>

<style scoped>

h2 {
  color: darkblue;
}

.card {
  border: 1px solid darkblue;
  width: 50%;
  margin: 1rem auto;
  display: flex;
}

.card img {
  width: 25%;
  margin: 1rem;
}

button {
  height: 2rem;
}

</style>
