import { PrismaOrdersRepository } from '../../repositories/prisma/orders-repository.ts'
import { UpdateUseCase } from '../update.ts'

export function makeUpdateUseCase() {
  const ordersRepository = new PrismaOrdersRepository()
  const registerUseCase = new UpdateUseCase(ordersRepository)

  return registerUseCase
}
