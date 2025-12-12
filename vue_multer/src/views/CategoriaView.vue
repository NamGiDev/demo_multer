<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const categorias = ref([]);
const modalVisible = ref(false);
const editId = ref(null);

const nombre = ref("");
const imagen = ref(null); 
const preview = ref(null);

const abrirCrear = () => {
  editId.value = null;
  nombre.value = "";
  imagen.value = null;
  preview.value = null;
  modalVisible.value = true;
};

const abrirEditar = (cat) => {
  editId.value = cat.id;
  nombre.value = cat.nombre;
  preview.value = "http://localhost:3000" + cat.urlImagen;
  modalVisible.value = true;
};

const onFile = (e) => {
  imagen.value = e.target.files[0];
  preview.value = URL.createObjectURL(imagen.value);
};

const cargarCategorias = async () => {
  const res = await axios.get("http://localhost:3000/categorias");
  categorias.value = res.data;
};

const guardar = async () => {
  const fd = new FormData();
  fd.append("nombre", nombre.value);
  if (imagen.value) fd.append("imagen", imagen.value);

  if (editId.value) {
    await axios.put(`http://localhost:3000/categorias/${editId.value}`, fd);
  } else {
    await axios.post("http://localhost:3000/categorias", fd);
  }

  modalVisible.value = false;
  cargarCategorias();
};

const eliminarCategoria = async (id) => {
  if (!confirm("¿Eliminar categoría?")) return;
  await axios.delete(`http://localhost:3000/categorias/${id}`);
  cargarCategorias();
};

onMounted(() => cargarCategorias());
</script>

<template>
  <div class="container">
    <h2>Categorías</h2>

    <button @click="abrirCrear">Nueva Categoría</button>

    <table border="1" cellpadding="5" style="margin-top: 20px;">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Imagen</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in categorias" :key="c.id">
          <td>{{ c.id }}</td>
          <td>{{ c.nombre }}</td>
          <td>
            <img :src="'http://localhost:3000' + c.urlImagen" width="60" />
          </td>
          <td>
            <button @click="abrirEditar(c)">Editar</button>
            <button @click="eliminarCategoria(c.id)">Eliminar</button>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- Modal -->
    <div v-if="modalVisible" class="modal-backdrop">
      <div class="modal">
        <h3>{{ editId ? "Editar Categoría" : "Nueva Categoría" }}</h3>

        <input v-model="nombre" placeholder="Nombre" />

        <input type="file" @change="onFile">

        <img v-if="preview" :src="preview" width="100" style="margin-top:10px;" />

        <br /><br />

        <button @click="guardar">Guardar</button>
        <button @click="modalVisible = false">Cancelar</button>
      </div>
    </div>

  </div>
</template>

<style>
.container {
  padding: 20px;
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,.5);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 20px;
  width: 300px;
  border-radius: 8px;
}
</style>
