<script setup lang="ts">
import CustomModal from '@/components/utils/CustomModal.vue'

import { ref, type Ref } from 'vue'
const showModal = ref(false)
function openModal() {
  showModal.value = true
}

import { TableItem } from '@/stores/table-item'

const itemIndex: Ref<number> = ref(-1)
import { useTableItemStore } from '@/stores/table-item'
import ItemForm from './ItemForm.vue'
import { it } from 'zod/locales'
const itemsStore = useTableItemStore()
function editItem(item: TableItem) {
  if (itemsStore.editTableItem(itemIndex.value, item)) {
    showModal.value = false
  }
}

const item: Ref<TableItem> = ref({ id: '', parent_id: '', name: '', radius: 0, type: '' })
const start = (newItem: TableItem, newIndex: number) => {
    item.value = { ...newItem }
    itemIndex.value = newIndex
    openModal()
}
defineExpose({ start })
</script>

<template>
  <CustomModal v-model="showModal" title="Edit Item">
    <ItemForm :form-data="item" @submit-form="editItem" submit-title="Edit" />
  </CustomModal>
</template>
