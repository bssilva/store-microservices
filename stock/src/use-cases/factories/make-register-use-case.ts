import { PrismaStocksRepository } from '../../repositories/prisma/stocks-repository.ts'
import { RegisterUseCase } from '../register.ts'

export function makeRegisterUseCase() {
  const stocksRepository = new PrismaStocksRepository()
  const registerUseCase = new RegisterUseCase(stocksRepository)

  return registerUseCase
}
