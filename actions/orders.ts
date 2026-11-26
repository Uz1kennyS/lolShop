'use server'
import prisma from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { OrderType } from '@/types'

export async function getOrders() {
  const user = await getCurrentUser()
  const userId = user?.id
  if (!user) return { success: false, message: '请先登录' }
  try {
    const orders: OrderType[] = await prisma.order.findMany({
      where: {
        userId,
      },
    })
    return { success: true, data: orders }
  } catch {
    return { success: false, message: '获取订单数据失败' }
  }
}
