<script setup lang="ts">
import type { TableItem } from '@/schemas/table-item';
import { ref, watch, type Ref } from 'vue'

// Emit: send data back to parent
const emit = defineEmits<{
  (e: 'submit-form', data: TableItem): void,
  (e: 'cancel-form', data: void): void
}>()

const submitForm = () => {
  // Emit the updated object to parent
  emit('submit-form', { ...props.formData })
}

// Props: receive object from parent
const props = defineProps<{
  formData: TableItem
  submitTitle: string
}>()
</script>

<template>
  <form @submit.prevent="submitForm">
    <div>
      <label for="id">ID:</label>
      <input id="id" v-model="props.formData.id" required />
    </div>
    <div>
      <label for="parent_id">Parent ID:</label>
      <input id="parent_id" v-model="props.formData.parent_id" />
    </div>
    <div>
      <label for="name">Name:</label>
      <input id="name" v-model="props.formData.name" required />
    </div>
    <div>
      <label for="radius">Radius:</label>
      <input
        id="radius"
        type="number"
        step="0.01"
        v-model.number="props.formData.radius"
        required
      />
    </div>
    <div>
      <label for="type">Type:</label>
      <select id="type" v-model="props.formData.type" required>
        <option value="bubble">Bubble</option>
        <option value="crack">Crack</option>
        <option value="scratch">Scratch</option>
      </select>
    </div>
    <button type="submit">{{ props.submitTitle }}</button>
    <button type="button" @click="emit('cancel-form')">Cancel</button>
  </form>
</template>
