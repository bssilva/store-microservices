import type { FastifyInstance } from 'fastify'
import { register } from './controllers/register.ts'
import { update } from './controllers/update.ts'
import { findById } from './controllers/find-by-id.ts'
import { list } from './controllers/list.ts'

export async function routes(app: FastifyInstance) {
  app.post('/', register)
  app.get('/:id', findById)
  app.get('/', list)
  app.put('/:id', update)
}
