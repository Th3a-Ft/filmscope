import {defineStore} from 'pinia'
import {computed, ref} from "vue";

//state = data/ref
//getter = computed
//actions = méthodes


export const userFavoriteStore = defineStore('favorites',()=>{
  const allFilms = ref([
    {id: 1, title: 'Dune', year: 2021, rating: 7.8, poster : 'https://static.posters.cz/image/750/122815.jpg'},
    {id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, poster :'https://m.media-amazon.com/images/I/71xDtUSyAKL._AC_UF1000,1000_QL80_.jpg'},
    {id: 3, title: 'Interstellar', year: 2014, rating: 8.6, poster : 'https://m.media-amazon.com/images/I/71cy9EKPKrL.jpg'},
    {id: 4, title: 'The Batman', year: 2022, rating: 7.8, poster:'https://static.posters.cz/image/750/124463.jpg'},
  ]);
  const favMovies = ref([])

  function addFavorite(film){
    favMovies.value.push(film)
    console.log("add " + film.title + " to fav")
  }

  function removeFavorite(film){
    favMovies.value.splice(favMovies.value.indexOf(film),1);
    console.log("remove " + film.title + " from fav")
  }

  function handleFavorite(film){
    isFavorite(film.id) ? removeFavorite(film) : addFavorite(film)
  }

  function isFavorite(filmId){
    return favMovies.value.some(film => film.id === filmId)
  }


  return {
    allFilms,
    favMovies,
    handleFavorite,
    isFavorite,
  }


})
