import { describe, it, expect } from 'vitest'

import { TableItemSchema, type TableItem } from '../table-item'

describe('Table-Item Validation', () => {
    it('should validate a correct TableItem', () => {
        const validItem: TableItem = {
            id: '1',
            parent_id: '2',
            name: 'Test Item',
            radius: 5.0,
            type: 'bubble'
        }

        const result = TableItemSchema.safeParse(validItem)

        expect(result.success).toBe(true)
    })

    it('should fail validation for missing required fields', () => {
        const invalidItem = {
            id: '',
            parent_id: '',
            name: '',
            radius: -1,
            type: 'invalid-type'
        }

        const result = TableItemSchema.safeParse(invalidItem)

        expect(result.success).toBe(false)
        if (!result.success) {
            expect(result.error.issues.length).toBeGreaterThan(0)
        }
    })
})
