import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.example.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || '',
        pass: process.env.SMTP_PASS || '',
      },
    });
  }

  async sendMail(to: string, subject: string, text: string, html?: string) {
    try {
      const mailOptions = {
        from: process.env.SMTP_FROM || '"USDT Payment System" <no-reply@myapp.com>',
        to,
        subject,
        text,
        html,
      };

      const info = await this.transporter.sendMail(mailOptions);
      console.log('Email sent: %s', info.messageId);
      return info;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }

  async sendPaymentNotification(orderId: number, amount: string, email: string) {
    const subject = `Оплата по заказу #${orderId}`;
    const text = `Поступила оплата на сумму ${amount} USDT для заказа #${orderId}.`;
    const html = `
      <h2>Оплата получена!</h2>
      <p>Поступила оплата на сумму <strong>${amount} USDT</strong> для заказа #${orderId}.</p>
      <p>Спасибо за использование нашей платежной системы!</p>
    `;

    return this.sendMail(email, subject, text, html);
  }

  async sendOrderCreatedNotification(orderId: number, amount: string, walletAddress: string, email: string) {
    const subject = `Создан заказ #${orderId}`;
    const text = `Создан заказ на сумму ${amount} USDT. Адрес для оплаты: ${walletAddress}`;
    const html = `
      <h2>Заказ создан!</h2>
      <p>Создан заказ #${orderId} на сумму <strong>${amount} USDT</strong>.</p>
      <p><strong>Адрес для оплаты:</strong> ${walletAddress}</p>
      <p>Срок действия адреса: 15 минут</p>
    `;

    return this.sendMail(email, subject, text, html);
  }
} 