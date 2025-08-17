import type { FastifyInstance } from 'fastify'
import { register } from './controllers/register.ts'
import { list } from './controllers/list.ts'
import { findById } from './controllers/find-by-id.ts'
import { update } from './controllers/update.ts'

export async function routes(app: FastifyInstance) {
  app.post('/', register)
  app.get('/', list)
  app.get('/:id', findById)
  app.put('/:id', update)
}
