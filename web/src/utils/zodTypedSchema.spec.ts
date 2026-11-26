import { describe, expect, it } from 'vitest'
import { z } from 'zod'

import { toTypedSchema } from './zodTypedSchema'

describe('toTypedSchema', () => {
  const schema = toTypedSchema(
    z.object({ title: z.string().min(1, 'required'), items: z.array(z.object({ name: z.string() })) }),
  )

  it('returns parsed values without errors', async () => {
    const values = { title: 'LaMathek', items: [{ name: 'Zelt' }] }
    expect(await schema.parse(values)).toEqual({ value: values, errors: [] })
  })

  it('reports issues under vee-validate field paths', async () => {
    const result = await schema.parse({ title: '', items: [{ name: 1 }] } as never)
    expect(result.value).toBeUndefined()
    expect(result.errors).toEqual([
      { path: 'title', errors: ['required'] },
      { path: 'items[0].name', errors: [expect.any(String)] },
    ])
  })
})
