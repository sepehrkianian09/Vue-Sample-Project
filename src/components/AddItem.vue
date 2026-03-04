<script setup lang="ts">
import CustomModal from '@/components/utils/CustomModal.vue'

import { ref } from 'vue'
const showModal = ref(false)
function openModal() {
  showModal.value = true
}

import { TableItem } from '@/stores/table-item'
const newItem: TableItem = {
  id: '0',
  parent_id: '1',
  name: 'steve',
  radius: 5,
  type: 'jesus',
}

import { useTableItemStore } from '@/stores/table-item'
const itemsStore = useTableItemStore()
function addItem() {
  if (itemsStore.addTableItem(newItem)) {
    showModal.value = false
  }
}
</script>

<template>
  <button @click="openModal">Add Item</button>

  <CustomModal v-model="showModal" title="My Custom Modal">
    <h2>Add New Item</h2>
    <form @submit.prevent="addItem">
      <div>
        <label for="id">ID:</label>
        <input id="id" v-model="newItem.id" required />
      </div>
      <div>
        <label for="parent_id">Parent ID:</label>
        <input id="parent_id" v-model="newItem.parent_id" />
      </div>
      <div>
        <label for="name">Name:</label>
        <input id="name" v-model="newItem.name" required />
      </div>
      <div>
        <label for="radius">Radius:</label>
        <input id="radius" type="number" v-model.number="newItem.radius" required />
      </div>
      <div>
        <label for="type">Type:</label>
        <input id="type" v-model="newItem.type" required />
      </div>
      <button type="submit">Add</button>
    </form>
  </CustomModal>
</template>
