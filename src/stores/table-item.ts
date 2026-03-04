import { ref } from 'vue'
import { defineStore } from 'pinia'

import { MOCK_TABLE_ITEMS, TableItemSchema, type TableItem } from '@/schemas/table-item'
const tableItems = ref<TableItem[]>(MOCK_TABLE_ITEMS)

const addTableItem = (item: TableItem) => {
  if (errorStore.validateObject(TableItemSchema, item)) {
    tableItems.value.push(item)
    return true
  }
  return false
}

const editTableItem = (index: number, updatedItem: TableItem) => {
  if (errorStore.validateObject(TableItemSchema, updatedItem)) {
    tableItems.value[index] = updatedItem
    return true
  }
  return false
}

const deleteTableItem = (index: number) => {
  tableItems.value.splice(index, 1)
}

import { useErrorStore } from '@/stores/error'

let errorStore: ReturnType<typeof useErrorStore>
export const useTableItemStore = defineStore('table-item', () => {
  if (!errorStore) {
    errorStore = useErrorStore()
  }

  return { tableItems, addTableItem, editTableItem, deleteTableItem }
})
