<script setup>
import axios from "axios";
import { ref } from "vue";

const idCategoria = ref(1);
const descripcion = ref("");
const precio = ref(0);
const imagen = ref(null);

const onFileChange = (e) => {
  imagen.value = e.target.files[0];
};

const guardar = async () => {
  const formData = new FormData();
  formData.append("idCategoria", idCategoria.value);
  formData.append("descripcion", descripcion.value);
  formData.append("precio", precio.value);
  formData.append("imagen", imagen.value);

  await axios.post("http://localhost:3000/productos", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  alert("Producto Guardado!");
};
</script>

<template>
  <div>
    <select v-model="idCategoria">
      <option value="2">Categoria 1</option>
    </select>

    <input v-model="descripcion" placeholder="Descripción">
    <input v-model="precio" type="number" placeholder="Precio">
    <input type="file" @change="onFileChange">

    <button @click="guardar">Guardar</button>
  </div>
</template>
