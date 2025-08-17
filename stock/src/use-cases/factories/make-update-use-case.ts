import { PrismaStocksRepository } from '../../repositories/prisma/stocks-repository.ts'
import { UpdateUseCase } from '../update.ts'

export function makeUpdateUseCase() {
  const stocksRepository = new PrismaStocksRepository()
  const updateUseCase = new UpdateUseCase(stocksRepository)

  return updateUseCase
}
