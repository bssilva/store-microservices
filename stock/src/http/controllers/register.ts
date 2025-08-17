import type { FastifyRequest, FastifyReply } from 'fastify'
import { makeRegisterUseCase } from '../../use-cases/factories/make-register-use-case.ts'
import { z } from 'zod'
import { ProductAlreadyExistsError } from '../../use-cases/errors/product-already-exists-error.ts'

export async function register(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    name: z.string(),
    value: z.number(),
    quantity: z.number(),
    code: z.number(),
  })

  const { name, value, quantity, code } = bodySchema.parse(request.body)

  try {
    const registerUseCase = makeRegisterUseCase()

    const { product } = await registerUseCase.execute({
      name,
      value,
      quantity,
      code,
    })

    return reply.status(201).send({ product })
  } catch (err) {
    if (err instanceof ProductAlreadyExistsError) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send()
  }
}
