<template>
  <input
    :value="modelValue"
    @input="$emit('update:modelValue',$event.target.value)"
    placeholder="Search by title"
    type="search"
  />
  <button @click="$emit('update:modelValue', '')">Reset search</button>

</template>

<script setup>
import {ref} from 'vue'

const searchQuery = ref()

const props = defineProps({
  modelValue:{
    type: String,
    default:''
  }
})

defineEmits(['update:modelValue']);


</script>


<style scoped>

hr {
  color:darkblue;
  width: 75%;
}

</style>
