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

import type { ZodSchema } from 'zod'
import { ZodError } from 'zod'

/**
 * Generic validator
 * @param schema - Zod schema for the object
 * @param data - Object to validate
 * @returns true if valid, false if invalid
 */
function validateObject<T>(schema: ZodSchema<T>, data: T): boolean {
  const result = schema.safeParse(data)

  if (!result.success) {
    // Format errors
    const formattedErrors: Record<string, string> = {}

    // Use Zod v4: result.error.issues
    result.error.issues.forEach((issue) => {
      const field = String(issue.path[0])
      formattedErrors[field] = issue.message
    })

    // Update error state
    setErrors(formattedErrors)
    return false
  }

  clearErrors()
  return true
}

export const useErrorStore = defineStore('error', () => {
  return { errors, validateObject, clearErrors, close, isOpen }
})
