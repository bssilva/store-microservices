import { PrismaStocksRepository } from '../../repositories/prisma/stocks-repository.ts'
import { ListUseCase } from '../list.ts'

export function makeListUseCase() {
  const stocksRepository = new PrismaStocksRepository()
  const listUseCase = new ListUseCase(stocksRepository)

  return listUseCase
}
