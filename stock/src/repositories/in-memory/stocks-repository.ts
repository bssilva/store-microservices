import { Prisma, Stock } from '../../generated/prisma'
import type { StocksRepository } from '../contracts/stocks-repository'
import { randomUUID } from 'node:crypto'

export class InMemoryStocksRepository implements StocksRepository {
  items: Stock[] = []

  async create(data: Prisma.StockCreateInput) {
    const product = {
      id: randomUUID(),
      name: data.name,
      code: data.code,
      value: new Prisma.Decimal(data.value.toString()),
      quantity: data.quantity,
      created_at: new Date(),
    }

    this.items.push(product)

    return product
  }

  async findByCode(code: number) {
    const product = this.items.find((item) => item.code === code)

    if (!product) return null

    return product
  }

  async findById(id: string) {
    const product = this.items.find((item) => item.id === id)

    if (!product) return null

    return product
  }

  async list(page: number, perPage: number): Promise<Stock[] | []> {
    const start = (page - 1) * perPage
    const end = page * perPage

    const products = this.items.slice(start, end)

    return products
  }

  async update(id: string, data: Prisma.StockUpdateInput): Promise<Stock> {
    const index = this.items.findIndex((item) => item.id === id)

    if (index === -1) {
      throw new Error('Stock not found')
    }

    const current = this.items[index]

    const product: Stock = {
      ...current,
      name: data.name ? data.name.toString() : current.name,
      code: data.code ? Number(data.code) : current.code,
      value: data.value
        ? new Prisma.Decimal(data.value.toString())
        : current.value,
      quantity: data.quantity ? Number(data.quantity) : current.quantity,
      created_at: current.created_at,
    }

    this.items[index] = product

    return product
  }
}
