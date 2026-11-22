'use server'

import prisma from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { CartType } from '@/types'
import { updateTag } from 'next/cache'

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
    return { success: false, message: '获取购物车数据失败' }
  }
}

export async function deleteItem(id: number) {
  const user = await getCurrentUser()
  if (!user) {
    return { success: false, message: '请先登录' }
  }

  try {
    const res = await prisma.cart.deleteMany({
      where: {
        id,
        userId: user.id,
      },
    })

    if (res.count === 0) {
      return { success: false, message: '商品不存在或无权删除' }
    }

    return { success: true, message: '删除成功' }
  } catch {
    return { success: false, message: '删除购物车商品失败' }
  }
}

export async function ask(question: { productId: number; question: string }) {
  const user = await getCurrentUser()
  if (!user) {
    return { success: false, message: '请先登录' }
  }
  try {
    await prisma.question.create({
      data: {
        productId: question.productId,
        question: question.question,
      },
    })
    updateTag('product')
    return { success: true, message: '提问成功' }
  } catch {
    return { success: false, message: '提问失败' }
  }
}
