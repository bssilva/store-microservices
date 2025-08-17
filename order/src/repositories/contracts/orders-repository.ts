import type { Prisma, Order } from '../../generated/prisma/index.js'

export interface OrdersRepository {
  create(data: Prisma.OrderCreateInput): Promise<Order>
  findById(id: string): Promise<Order | null>
  list(page: number, perPage: number): Promise<Order[] | []>
  update(id: string, data: Prisma.OrderUpdateArgs['data']): Promise<Order>
}
