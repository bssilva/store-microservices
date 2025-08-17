import type { FastifyRequest, FastifyReply } from 'fastify'
import { makeFindByIdUseCase } from '../../use-cases/factories/make-find-by-id-use-case.ts'
import { z } from 'zod'
import { OrderNotFound } from '../../use-cases/errors/order-not-found.ts'

export async function findById(request: FastifyRequest, reply: FastifyReply) {
  const paramSchema = z.object({
    id: z.string(),
  })

  const { id } = paramSchema.parse(request.params)

  const findByIdUseCase = makeFindByIdUseCase()

  try {
    const { order } = await findByIdUseCase.execute({ id })

    return reply.status(200).send({ order })
  } catch (err) {
    if (err instanceof OrderNotFound) {
      return reply.status(404).send({
        message: err.message,
      })
    }
    return reply.status(500).send()
  }
}
