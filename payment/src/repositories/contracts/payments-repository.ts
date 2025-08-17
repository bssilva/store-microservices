import type { Prisma, Payment } from '../../generated/prisma/index.js'

export interface PaymentsRepository {
  create(data: Prisma.PaymentCreateInput): Promise<Payment>
}
