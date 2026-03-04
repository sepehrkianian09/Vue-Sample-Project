import { defineStore } from 'pinia'
import { ref } from 'vue'

const errors = ref<Record<string, string>>({})
const isOpen = ref(false)

function setErrors(newErrors: Record<string, string>) {
  errors.value = newErrors
  isOpen.value = true
}

function clearErrors() {
  errors.value = {}
  isOpen.value = false
}

function close() {
  isOpen.value = false
}

export const useErrorStore = defineStore('error', () => {
  return { errors, setErrors, clearErrors, close, isOpen }
})
