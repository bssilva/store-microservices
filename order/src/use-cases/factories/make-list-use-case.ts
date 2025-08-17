import { PrismaOrdersRepository } from '../../repositories/prisma/orders-repository.ts'
import { ListUseCase } from '../list.ts'

export function makeListUseCase() {
  const ordersRepository = new PrismaOrdersRepository()
  const listUseCase = new ListUseCase(ordersRepository)

  return listUseCase
}
