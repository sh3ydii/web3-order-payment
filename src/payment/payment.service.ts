import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'prisma/prisma.service';
import { TronWeb } from 'tronweb';
import axios from 'axios';
import { Cron } from '@nestjs/schedule';
import { EmailService } from '../email/email.service';

@Injectable()
export class PaymentService {
    private readonly tronweb: TronWeb

    constructor(
        private readonly prisma: PrismaService, 
        private readonly emailService: EmailService
    ) {
        this.tronweb = new TronWeb({
            fullHost: 'https://api.shasta.trongrid.io',
        });
    }

    async createOrder(amount: number) {
        try {
        const wallet = await this.tronweb.createAccount();

        const order = await this.prisma.order.create({
            data: {
                amount_usdt: amount,
                status: 'WAITING',
                wallet: {
                    create: {
                        address: wallet.address.base58,
                        private_key: wallet.privateKey,
                        expired_at: new Date(Date.now() + 1000 * 60 * 15)
                    }
                }
            },
            include: {
                wallet: {
                    select: {
                        address: true,
                        expired_at: true
                    }
                }
            }
        })

        if (process.env.ADMIN_EMAIL) {
            await this.emailService.sendOrderCreatedNotification(
                order.id,
                amount.toString(),
                order.wallet.address,
                process.env.ADMIN_EMAIL
            );
        }

        return order;
    } catch(err) {
        console.log(err.message);
        throw new BadRequestException('Ошибка при создании заказа.')
    }
    }

    @Cron("* * * * *")
    async checkOrder() {
        try {
        const activeOrder = await this.prisma.order.findMany({
            where: {
                wallet: {
                    expired_at: {
                        gt: new Date()
                    }
                },
                status: {
                    not: "CANCELLED"
                }
            },
            include: {
                wallet: {
                    select: {
                        address: true,
                        expired_at: true
                    }
                }
            }
        })
        console.log("Order with not expired time: ", activeOrder)

        await this.prisma.order.updateMany({
            where: {
              wallet: {
                expired_at: {
                  lt: new Date(), 
                },
              },
              status: {
                not: 'CANCELLED', 
              },
            },
            data: {
              status: 'CANCELLED',
            },
        });
        for (const order of activeOrder) {
            const response = await axios.get(`https://api.trongrid.io/v1/accounts/${order.wallet.address}/transactions/trc20`);
            const tsx = response.data.data;

            for (const tx of tsx) {
                if (Number(tx.value) >= order.amount_usdt * 1e6 && tx.to == order.wallet.address && tx.token_info.name === "USDT") {
                    console.log(`Order with id: ${order.id} paid`)
                    await this.prisma.order.update({
                        where: {
                            id: order.id
                        },
                        data: {
                            status: 'PAID'
                        }
                    })

                    if (process.env.ADMIN_EMAIL) {
                        await this.emailService.sendPaymentNotification(
                            order.id,
                            (Number(tx.value) / 1e6).toString(),
                            process.env.ADMIN_EMAIL
                        );
                    }
                    break;
                }
            }
        }
    } catch(err) {
        console.log(err.message)
        throw new BadRequestException('Ошибка при проверки оплаты.')
    }
    }

    async getOrder(id: number) {
        try {
            return await this.prisma.order.findFirst({
                where: {
                    id
                }
            })
        } catch(err) {
            console.log(err.message)
            throw new BadRequestException('Ошибка при получении заказа.')
        }
    }
}

