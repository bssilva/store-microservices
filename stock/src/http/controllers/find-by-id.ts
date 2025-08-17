import type { FastifyRequest, FastifyReply } from 'fastify'
import { makeFindByIdUseCase } from '../../use-cases/factories/make-find-by-id-use-case.ts'
import { z } from 'zod'
import { ProductNotFoundError } from '../../use-cases/errors/product-not-found-error.ts'

export async function findById(request: FastifyRequest, reply: FastifyReply) {
  const paramSchema = z.object({
    id: z.string(),
  })

  const { id } = paramSchema.parse(request.params)

  const findByIdUseCase = makeFindByIdUseCase()

  try {
    const { product } = await findByIdUseCase.execute({ id })

    return reply.status(200).send({ product })
  } catch (err) {
    if (err instanceof ProductNotFoundError) {
      return reply.status(404).send({
        message: err.message,
      })
    }
    return reply.status(500).send()
  }
}
