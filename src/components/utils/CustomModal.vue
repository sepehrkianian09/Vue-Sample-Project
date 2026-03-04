<script setup lang="ts">
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  title: { type: String, default: 'Modal Title' },
})

const emit = defineEmits(['update:modelValue'])

function close() {
  emit('update:modelValue', false)
}
</script>

<template>
  <div v-if="modelValue" class="modal-overlay" @click.self="close">
    <div class="modal-container">
      <header class="modal-header">
        <h3>{{ title }}</h3>
        <button @click="close">✖</button>
      </header>
      <section class="modal-body">
        <slot />
      </section>
      <!-- <footer class="modal-footer">
        <button @click="close">Close</button>
      </footer> -->
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

.modal-container {
  background: var(--color-background);
  border-radius: 8px;
  width: 400px;
  max-width: 90%;
  padding: 1rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-body {
  margin: 1rem 0;
}

.modal-footer {
  text-align: right;
}
</style>
