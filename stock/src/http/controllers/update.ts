import type { FastifyRequest, FastifyReply } from 'fastify'
import { makeUpdateUseCase } from '../../use-cases/factories/make-update-use-case.ts'
import { z } from 'zod'
import { ProductNotFoundError } from '../../use-cases/errors/product-not-found-error.ts'

export async function update(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    name: z.string().optional(),
    value: z
      .number()
      .refine((val) => /^\d+(\.\d{1,2})?$/.test(val.toString()), {
        message: 'O valor deve ter no máximo duas casas decimais',
      })
      .optional(),
    quantity: z.number().optional(),
    code: z.number().optional(),
  })

  const paramSchema = z.object({
    id: z.string(),
  })

  const { name, value, quantity, code } = bodySchema.parse(request.body)
  const { id } = paramSchema.parse(request.params)

  try {
    const updateUseCase = makeUpdateUseCase()

    const { product } = await updateUseCase.execute({
      id,
      name,
      value,
      quantity,
      code,
    })

    return reply.status(200).send({ product })
  } catch (err) {
    if (err instanceof ProductNotFoundError) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send()
  }
}
