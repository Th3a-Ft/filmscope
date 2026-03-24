<template>
  <div class="card">
    <img :src="url_img" :alt="title"/>
    <div>
      <h2>{{ title }}</h2>
      <p>{{ year }}</p>
      <p>{{ rating }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title: {type: String, required: true},
  year: {type: Number, required: true},
  rating: {type: Number, required: true},
  url_img: {type: String, required: true},
})

</script>

<style scoped>

h2 {
  color: darkred;
}

.card {
  border: 1px solid darkred;
  width: 50%;
  margin: 1rem auto;

  display: flex;
}

.card img{
  width:25%;
  margin: 1rem;
}

</style>
