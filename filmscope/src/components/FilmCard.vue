<template>
  <div class="card">
    <img
      :src="url_img"
      :alt="title"/>
    <div>
      <h2>{{ title }}</h2>
      <p>{{ year }}</p>
      <p>{{ rating }}</p>
      <button @click="toggleFav">{{ fav ? 'Remove from fav' : 'Add to fav' }}</button>
      <br>
      <router-link :to="`/movie-detail/${id}`">More</router-link>

    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id:{
    type: Number,
    required: true
  },
  title:{
    type: String,
    required: true
  },
  year: {
    type: Number,
    required: true
  },
  rating: {
    type: Number,
    required: true
  },
  url_img: {
    type: String,
    required: true
  },
  fav:{
    type: Boolean,
    required: true
  }
})

const emit=defineEmits(["addToFav"]);

function toggleFav() {
  console.log(props.title +" has been successfully added to your favorite");
  emit("addToFav", props.title);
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

.card img{
  width:25%;
  margin: 1rem;
}

button{
  height: 2rem;
}

</style>
