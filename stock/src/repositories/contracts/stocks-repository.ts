import type { Prisma, Stock } from '../../generated/prisma/index.js'

export interface StocksRepository {
  create(data: Prisma.StockCreateInput): Promise<Stock>
  update(id: string, data: Prisma.StockUpdateArgs['data']): Promise<Stock>
  findByCode(code: number): Promise<Stock | null>
  findById(id: string): Promise<Stock | null>
  list(page: number, perPage: number): Promise<Stock[] | []>
}
