import type { FastifyRequest, FastifyReply } from 'fastify'
import { makeListUseCase } from '../../use-cases/factories/make-list-use-case.ts'
import { z } from 'zod'

export async function list(request: FastifyRequest, reply: FastifyReply) {
  const paramSchema = z.object({
    page: z.string().default('1'),
    perPage: z.string().default('10'),
  })

  const { page, perPage } = paramSchema.parse(request.query)

  const listUseCase = makeListUseCase()
  try {
    const { products } = await listUseCase.execute({
      page: Number(page),
      perPage: Number(perPage),
    })
    return reply.status(200).send({ products })
  } catch (err) {
    return reply.status(500).send()
  }
}
