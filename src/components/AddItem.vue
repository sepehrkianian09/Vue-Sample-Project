<script setup lang="ts">
import CustomModal from '@/components/utils/CustomModal.vue'

import { ref, type Ref } from 'vue'
const showModal = ref(false)
function openModal() {
  showModal.value = true
}

import { useTableItemStore } from '@/stores/table-item'
import ItemForm from './ItemForm.vue'
import type { TableItem } from '@/schemas/table-item'
const itemsStore = useTableItemStore()
function addItem(item: TableItem) {
  if (itemsStore.addTableItem(item)) {
    showModal.value = false
    newItem.value = { id: '', parent_id: '', name: '', radius: 0, type: 'bubble' }
  }
}

const newItem: Ref<TableItem> = ref({ id: '', parent_id: '', name: '', radius: 0, type: 'bubble' })
</script>

<template>
  <button @click="openModal">Add Item</button>

  <CustomModal v-model="showModal" title="Add Item">
    <ItemForm :form-data="newItem" @submit-form="addItem" @cancel-form="showModal = false" submit-title="Add"  />
  </CustomModal>
</template>
