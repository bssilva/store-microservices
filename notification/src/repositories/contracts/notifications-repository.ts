import type { Prisma, Notification } from '../../generated/prisma/index.js'

export interface NotificationsRepository {
  create(data: Prisma.NotificationCreateInput): Promise<Notification>
}
