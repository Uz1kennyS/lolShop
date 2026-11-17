'use server'
import prisma from '@/lib/prisma'

export async function addCart(
  name: string,
  productId: number,
  userId: number,
  image: string,
  category: string,
  count: number,
  price: number
) {
  const exitCartItem = await prisma.cart.findFirst({
    where: {
      userId,
      productId,
    },
  })

  if (exitCartItem) {
    await prisma.cart.update({
      where: {
        id: exitCartItem.id,
      },
      data: {
        count: exitCartItem.count + count,
      },
    })
  } else {
    const cartItem = prisma.cart.create({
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
    return cartItem
  }
}
