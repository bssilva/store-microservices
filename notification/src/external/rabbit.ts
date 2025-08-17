/* eslint-disable camelcase */
import amqp from 'amqplib'
import nodemailer from 'nodemailer'

import { PrismaNotificationsRepository } from '../repositories/prisma/notifications-repository.ts'
import { env } from '../env/index.ts'

const EXCHANGE = 'events_order'
const EXCHANGE_TYPE = 'topic'

let channel, connection

export class Rabbit {
  async initRabbit() {
    connection = await amqp.connect('amqp://user:password@rabbitmq:5672')
    channel = await connection.createChannel()
  }

  async consumerPaymentProcessed() {
    await this.initRabbit()
    await channel.assertExchange(EXCHANGE, EXCHANGE_TYPE, { durable: true })

    const notificationsQueue = 'notifications_queue'
    await channel.assertQueue(notificationsQueue, { durable: true })
    await channel.bindQueue(notificationsQueue, EXCHANGE, 'payment.completed')

    channel.consume(
      notificationsQueue,
      async (msg) => {
        if (msg) {
          const content = JSON.parse(msg.content.toString())
          console.log('mensagem recebida')
          console.log(content)
          const { paid } = content.data

          console.log('paid ', paid)

          const { customer_name, customer_email, value } = content.data.order
          console.log('paid ', { customer_name, customer_email, value })

          let subject = '✅ Pagamento Aprovado'
          let text = `Olá ${customer_name}, seu pagamento no valor de R$${value} foi aprovado com sucesso! Obrigado pela preferência.`
          let html = `<p>Olá, ${customer_name} </p><p>Seu pagamento no valor de <b>R$${value}</b> foi <span style="color:green;"><b>aprovado</b></span> com sucesso.</p><p>Obrigado por nos escolher</p>`

          if (!paid) {
            subject = '❌ Pagamento Negado'
            text = `Olá ${customer_name}, infelizmente seu pagamento no valor de R$${value} não foi aprovado. Verifique seus dados ou tente outro método de pagamento.`
            html = `<p>Olá, ${customer_name} </p><p>Infelizmente, seu pagamento no valor de <b>R$${value}</b> foi <span style="color:red;"><b>negado</b></span>.</p><p>Verifique seus dados ou tente outro método de pagamento.</p>`
          }

          await this.sendEmail({ to: customer_email, subject, text, html })
          await this.saveNotification({ content: html, customer_email })

          channel.ack(msg)
        }
      },
      { noAck: false },
    )
  }

  async saveNotification({ content, customer_email }) {
    const notificationRepository = new PrismaNotificationsRepository()

    await notificationRepository.create({ content, email: customer_email })
  }

  async sendEmail({ to, subject, text, html }) {
    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: env.EMAIL_USER,
          pass: env.EMAIL_PASSWORD,
        },
      })

      await transporter.sendMail({
        from: `Notification Service <${env.EMAIL_USER}>`,
        to,
        subject,
        text,
        html,
      })
    } catch (err) {
      console.error('Erro ao enviar email:', err)
    }
  }
}
