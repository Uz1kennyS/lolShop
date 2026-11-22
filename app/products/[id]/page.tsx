import Layout from '@/components/Layout'
import ProductDetail from '@/components/product/ProductDetail'
import prisma from '@/lib/prisma'
import { Product, Detail } from '@/types'
import { cacheTag } from 'next/cache'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'

interface PageProps {
  params: Promise<{ id: string }>
}

async function ProductInner({ params }: PageProps) {
  'use cache'
  cacheTag('product')

  const { id } = await params
  const productId = Number(id)
  if (isNaN(productId)) notFound()

  const product: Product | null = await prisma.products.findUnique({
    where: { id: productId },
  })
  if (!product) notFound()

  const productDetail: Detail | null = await prisma.productdetail.findFirst({
    where: { productId },
  })

  const qaList = await prisma.question.findMany({
    where: { productId: Number(id) },
    include: {
      answers: { orderBy: { a_id: 'asc' } },
    },
    orderBy: { q_id: 'desc' },
  })

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <nav className="mb-6 text-sm text-slate-500">
          <Link href="/">首页</Link>
          <span className="mx-2">/</span>
          <span>商品</span>
          <span className="mx-2">/</span>
          <span>{product.name}</span>
        </nav>
        <p className="text-xs text-slate-400 mb-6">
          以下为商品详情与规格说明：价格、库存与优惠活动以结算页展示为准，下单前请再次确认。
        </p>
        <ProductDetail
          product={product as Product}
          detail={productDetail as Detail}
          qaList={qaList}
        />
      </div>
    </Layout>
  )
}

export default async function ProductPage(props: PageProps) {
  return (
    <Suspense>
      <ProductInner {...props} />
    </Suspense>
  )
}
