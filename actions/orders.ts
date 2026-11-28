'use server'
import prisma from '@/lib/prisma'
import { withActionAuth } from '@/lib/auth'
import { OrderType } from '@/types'

export const getOrders = withActionAuth(async user => {
  try {
    const orders: OrderType[] = await prisma.order.findMany({
      where: {
        userId: user.id,
      },
    })
    return { success: true, data: orders }
  } catch {
    return { success: false, message: '获取订单数据失败' }
  }
})
