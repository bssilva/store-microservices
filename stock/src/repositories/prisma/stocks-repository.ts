import type { Prisma, Stock } from '../../generated/prisma/index.js'
import { prisma } from '../../lib/prisma.ts'

import type { StocksRepository } from '../contracts/stocks-repository.ts'

export class PrismaStocksRepository implements StocksRepository {
  async create(data: Prisma.StockCreateInput) {
    const product = await prisma.stock.create({
      data,
    })

    return product
  }

  async findByCode(code: number) {
    const product = await prisma.stock.findUnique({
      where: { code },
    })

    return product
  }

  async findById(id: string): Promise<Stock | null> {
    const product = await prisma.stock.findUnique({
      where: { id },
    })

    return product
  }

  async list(page: number, perPage: number): Promise<Stock[] | []> {
    const products = await prisma.stock.findMany({
      skip: (page - 1) * perPage,
      take: perPage,
      orderBy: { created_at: 'desc' },
    })

    return products
  }

  async update(id: string, data: Prisma.StockUpdateInput): Promise<Stock> {
    const product = await prisma.stock.update({
      data,
      where: { id },
    })

    return product
  }
}
