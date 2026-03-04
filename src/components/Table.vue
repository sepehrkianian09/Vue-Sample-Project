<script setup lang="ts">
import { ref, computed } from 'vue'
import AddItem from '@/components/AddItem.vue'

import { useTableItemStore } from '@/stores/table-item'
const itemsStore = useTableItemStore()

const deleteItem = (index: number) => {
  itemsStore.deleteTableItem(index)
  console.log(`deleted item at index ${index}`)
}

import EditItem from './EditItem.vue'
import type { TableItem } from '@/schemas/table-item'
const editItemRef = ref<InstanceType<typeof EditItem>>()
const editItem = (item: TableItem, index: number) => {
  if (editItemRef.value) {
    editItemRef.value.start(item, index)
    console.log(`editing item at index ${index}`)
  }
}
</script>

<template>
  <div>
    <h1>Table</h1>

    <table border="1">
      <thead>
        <tr>
          <th>ID</th>
          <th>Parent ID</th>
          <th>Name</th>
          <th>Radius</th>
          <th>Type</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(item, index) in itemsStore.tableItems" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.parent_id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.radius }}</td>
          <td>{{ item.type }}</td>
          <td>
            <button @click="editItem(item, index)">Edit</button>
          </td>
          <td>
            <button @click="deleteItem(index)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>

    <AddItem />
    <EditItem ref="editItemRef" />

    <div>
      <button @click="itemsStore.save()">Save</button>
    </div>
  </div>
</template>
