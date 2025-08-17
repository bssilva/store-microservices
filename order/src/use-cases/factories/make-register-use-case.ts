import { PrismaOrdersRepository } from '../../repositories/prisma/orders-repository.ts'
import { Stock } from '../../external/stock.ts'
import { Rabbit } from '../../external/rabbit.ts'
import { RegisterUseCase } from '../register.ts'

export function makeRegisterUseCase() {
  const ordersRepository = new PrismaOrdersRepository()
  const stockService = new Stock()
  const rabbitMQ = new Rabbit()

  const registerUseCase = new RegisterUseCase(
    ordersRepository,
    stockService,
    rabbitMQ,
  )

  return registerUseCase
}
