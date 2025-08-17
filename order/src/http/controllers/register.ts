import type { FastifyRequest, FastifyReply } from 'fastify'
import { z } from 'zod'

import { InvalidQuantityAvailableStock } from '../../use-cases/errors/invalid-quantity-available-stock.ts'
import { makeRegisterUseCase } from '../../use-cases/factories/make-register-use-case.ts'

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    quantity: z.number(),
    product_id: z.string(),
    customer_name: z.string(),
    customer_email: z.string(),
  })

  const { quantity, product_id, customer_name, customer_email } =
    bodySchema.parse(request.body)

  const registerUseCase = makeRegisterUseCase()

  try {
    const { order } = await registerUseCase.execute({
      quantity,
      customer_email,
      customer_name,
      product_id,
    })
    return reply.status(201).send({ order })
  } catch (err) {
    if (err instanceof InvalidQuantityAvailableStock) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send({ err })
  }
}
