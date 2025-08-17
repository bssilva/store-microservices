import amqp from 'amqplib'
import { Stock } from '../external/stock.ts'
import { Order } from '../external/order.ts'
import { PrismaPaymentsRepository } from '../repositories/prisma/payments-repository.ts'

const EXCHANGE = 'events_order'
const EXCHANGE_TYPE = 'topic'

let channel, connection

export class Rabbit {
  async initRabbit() {
    connection = await amqp.connect('amqp://user:password@rabbitmq:5672')
    channel = await connection.createChannel()
  }

  async consumerOrderCreated() {
    await this.initRabbit()
    await channel.assertExchange(EXCHANGE, EXCHANGE_TYPE, { durable: true })

    const paymentsQueue = 'payments_queue'
    await channel.assertQueue(paymentsQueue, { durable: true })
    await channel.bindQueue(paymentsQueue, EXCHANGE, 'order.created')

    channel.consume(
      paymentsQueue,
      async (msg) => {
        if (msg) {
          const content = JSON.parse(msg.content.toString())

          console.log('Processando pagamento')
          console.log(content)
          const processPayment = await this.simulePayment()
          console.log(processPayment)

          if (processPayment === 0) {
            console.log('Rejeitado')
            await this.updateQuantityProductStock({
              id: content.data.product_id,
              quantity: content.data.quantity,
            })
            await this.updateStatusOrder({
              orderId: content.data.id,
              newStatus: 'rejected',
            })
            await this.sendMessageNotificationQueue({
              order: content.data,
              paid: false,
            })
            channel.ack(msg)
          } else {
            await this.saveDataPayment({ order: content.data })
            await this.updateStatusOrder({
              orderId: content.data.id,
              newStatus: 'paid',
            })
            await this.sendMessageNotificationQueue({
              order: content.data,
              paid: true,
            })

            channel.ack(msg)
          }
        }
      },
      { noAck: false },
    )
  }

  async sendMessageNotificationQueue({ order, paid }) {
    console.log('Enviando mensagem')
    const notificationsQueue = 'notifications_queue'
    await channel.assertQueue(notificationsQueue, { durable: true })
    await channel.bindQueue(notificationsQueue, EXCHANGE, 'payment.completed')

    const payload = {
      event: 'payment.completed',
      timestamp: new Date().toISOString(),
      data: { order, paid },
    }

    channel.publish(
      EXCHANGE,
      'payment.completed',
      Buffer.from(JSON.stringify(payload)),
      {
        persistent: true,
      },
    )
  }

  async simulePayment() {
    // return 1
    return new Promise((resolve) => {
      setTimeout(() => {
        const resultado = Math.floor(Math.random() * 2)
        resolve(resultado)
      }, 10000)
    })
  }

  async saveDataPayment({ order }) {
    const paymentsRepository = new PrismaPaymentsRepository()

    const payloadPayment = {
      order_id: order.id,
      value: order.value,
      customer_email: order.customer_email,
      created_at: new Date(),
    }

    await paymentsRepository.create(payloadPayment)
  }

  async updateStatusOrder({ orderId, newStatus }) {
    console.log('Atualizando status order')
    const orderService = new Order()

    await orderService.updateOrderStatus(orderId, newStatus)
  }

  async updateQuantityProductStock({ id, quantity }) {
    const stockService = new Stock()

    const productDetails = await stockService.getProductById(id)

    const newQuantity = quantity + productDetails.quantity
    console.log('Atualizando qtd do produto')
    console.log(newQuantity)
    console.log(productDetails)

    await stockService.updateProductQuantity(id, newQuantity)
  }
}
