import type { FastifyRequest, FastifyReply } from 'fastify'
import { $Enums } from '../../generated/prisma/index.js'
import { makeUpdateUseCase } from '../../use-cases/factories/make-update-use-case.ts'
import { z } from 'zod'
import { OrderNotFound } from '../../use-cases/errors/order-not-found.ts'

export async function update(request: FastifyRequest, reply: FastifyReply) {
  const bodySchema = z.object({
    status: z.enum($Enums.StatusOrder),
  })

  const paramSchema = z.object({
    id: z.string(),
  })

  const { status } = bodySchema.parse(request.body)
  const { id } = paramSchema.parse(request.params)

  try {
    const updateUseCase = makeUpdateUseCase()

    const { order } = await updateUseCase.execute({
      id,
      status,
    })

    return reply.status(200).send({ order })
  } catch (err) {
    if (err instanceof OrderNotFound) {
      return reply.status(400).send({ message: err.message })
    }
    return reply.status(500).send()
  }
}
