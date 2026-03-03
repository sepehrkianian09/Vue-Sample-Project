<script setup lang="ts">
import { ref, computed } from "vue"
import { useTableItemStore } from "@/stores/table-item"


const itemsStore = useTableItemStore()
const items = itemsStore.tableItems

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
        <tr v-for="item in items" :key="item.id">
          <td>{{ item.id }}</td>
          <td>{{ item.parent_id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.radius }}</td>
          <td>{{ item.type }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>