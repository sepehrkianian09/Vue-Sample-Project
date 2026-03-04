<script setup lang="ts">
import { computed } from 'vue'
import { useErrorStore } from '@/stores/error'
import CustomModal from './CustomModal.vue'

const errorStore = useErrorStore()

const hasErrors = computed(() => errorStore.isOpen && Object.keys(errorStore.errors).length > 0)
</script>

<template>
  <CustomModal
    v-model="hasErrors"
    title="Validation Errors"
    @update:model-value="errorStore.close()"
  >
    <ul class="error-list">
      <li v-for="(msg, key) in errorStore.errors" :key="key" class="error-item">
        {{ msg }}
      </li>
    </ul>
  </CustomModal>
</template>

<style scoped>
/* List: vertical spacing between items, margin bottom */
.error-list {
  margin-bottom: 1rem; /* mb-4 */
  list-style-type: none; /* remove bullets if desired */
  padding: 0;
}

.error-list .error-item {
  font-size: 0.875rem; /* text-sm */
  color: #f87171; /* Tailwind red-500 */
  margin-bottom: 0.5rem; /* space-y-2 equivalent */
}
</style>
