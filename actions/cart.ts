'use server'

import prisma from '@/lib/prisma'
import { withActionAuth } from '@/lib/auth'
import { CartType } from '@/types'
import { updateTag } from 'next/cache'

export const addCart = withActionAuth(
  async (
    user,
    name: string,
    productId: number,
    image: string,
    category: string,
    count: number,
    price: number
  ) => {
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
)

export const getCart = withActionAuth(async user => {
  try {
    const cart: CartType[] = await prisma.cart.findMany({
      where: {
        userId: user.id,
      },
    })
    return { success: true, data: cart }
  } catch {
    return { success: false, message: '获取购物车数据失败' }
  }
})

export const deleteItem = withActionAuth(async (user, id: number) => {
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
})

export const ask = withActionAuth(
  async (_user, question: { productId: number; question: string }) => {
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
)
