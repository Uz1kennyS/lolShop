'use server'

import prisma from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { CartType } from '@/types'

export async function addCart(
  name: string,
  productId: number,
  image: string,
  category: string,
  count: number,
  price: number
) {
  // 服务端直接通过 getCurrentUser 获取当前登录用户，无需也不能使用客户端 Hook
  const user = await getCurrentUser()
  if (!user) {
    return { success: false, message: '请先登录' }
  }

  const userId = user.id

  try {
    const exitCartItem = await prisma.cart.findFirst({
      where: {
        userId,
        productId,
      },
    })

    if (exitCartItem) {
      const updated = await prisma.cart.update({
        where: {
          id: exitCartItem.id,
        },
        data: {
          count: exitCartItem.count + count,
        },
      })
      return { success: true, data: updated }
    } else {
      const cartItem = await prisma.cart.create({
        data: {
          name,
          userId,
          image,
          category,
          price,
          count,
          productId,
        },
      })
      return { success: true, data: cartItem }
    }
  } catch {
    return { success: false, message: '添加购物车失败' }
  }
}

export async function getCart() {
  const user = await getCurrentUser()
  const userId = user?.id
  try {
    const cart: CartType[] = await prisma.cart.findMany({
      where: {
        userId,
      },
    })
    return { success: true, data: cart }
  } catch {
    return { success: false, message: '获取购物车失败' }
  }
}
