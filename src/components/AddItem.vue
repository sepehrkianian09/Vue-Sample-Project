<script setup lang="ts">
import CustomModal from '@/components/utils/CustomModal.vue'

import { ref } from 'vue'
const showModal = ref(false)
function openModal() {
  showModal.value = true
}

import { TableItem, useTableItemStore } from '@/stores/table-item'
import ItemForm from './ItemForm.vue'
const itemsStore = useTableItemStore()
function addItem(item: TableItem) {
  if (itemsStore.addTableItem(item)) {
    showModal.value = false
    newItem.value = { id: '', parent_id: '', name: '', radius: 0, type: '' }
  }
}

const newItem = ref({ id: '', parent_id: '', name: '', radius: 0, type: '' })
</script>

<template>
  <button @click="openModal">Add Item</button>

  <CustomModal v-model="showModal" title="Add Item">
    <ItemForm :form-data="newItem" @submit-form="addItem" submit-title="Add" />
  </CustomModal>
</template>
