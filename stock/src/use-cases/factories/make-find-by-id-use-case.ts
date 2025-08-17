import { PrismaStocksRepository } from '../../repositories/prisma/stocks-repository.ts'
import { FindByIdUseCase } from '../find-by-id.ts'

export function makeFindByIdUseCase() {
  const stocksRepository = new PrismaStocksRepository()
  const findByIdUseCase = new FindByIdUseCase(stocksRepository)

  return findByIdUseCase
}
