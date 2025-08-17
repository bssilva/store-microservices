import { PrismaOrdersRepository } from '../../repositories/prisma/orders-repository.ts'
import { FindByIdUseCase } from '../find-by-id.ts'

export function makeFindByIdUseCase() {
  const ordersRepository = new PrismaOrdersRepository()
  const findByIDUseCase = new FindByIdUseCase(ordersRepository)

  return findByIDUseCase
}
