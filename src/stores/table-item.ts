import { ref } from 'vue'
import { defineStore } from 'pinia'

import { MOCK_TABLE_ITEMS, TableItemSchema, type TableItem } from '@/schemas/table-item'
const tableItems = ref<TableItem[]>([])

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

const save = () => {
  storage.setItem('tableItems', tableItems.value)
}

import { useErrorStore } from '@/stores/error'
import { LocalStorage } from '@/storage/local'
import type { DataStorage } from '@/storage/interface'

let errorStore: ReturnType<typeof useErrorStore>
const storage: DataStorage = new LocalStorage()
export const useTableItemStore = defineStore('table-item', () => {
  tableItems.value = storage.getItem<TableItem[]>('tableItems') || MOCK_TABLE_ITEMS

  if (!errorStore) {
    errorStore = useErrorStore()
  }

  return { tableItems, addTableItem, editTableItem, deleteTableItem, save }
})
