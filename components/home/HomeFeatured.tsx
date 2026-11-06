import prisma from '@/lib/prisma'
import { Product } from '@/types'

export default function HomeFeatured() {
  const products: Product[] = prisma.products.findMany({
    skip: 0,
    take: 12,
    orderBy: { id: 'asc' },
  })
  return <div></div>
}
