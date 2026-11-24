import Layout from '@/components/Layout'
import SideBar from '@/components/product/SideBar'
import ProductCard from '@/components/ProductCard'
import prisma from '@/lib/prisma'
import { Product } from '@/types'
import Link from 'next/link'
import { Suspense } from 'react'

interface PageProps {
  searchParams: Promise<{ page?: string; category?: string }>
}

async function ProductDetail({ searchParams }: PageProps) {
  const { category, page } = await searchParams
  const categoryId = category ? Number(category) : undefined
  const products: Product[] = await prisma.products.findMany({
    skip: 0,
    take: 12,
    orderBy: { id: 'asc' },
  })
  return (
    <>
      <SideBar activeId={categoryId} />
      <div className="flex flex-wrap gap-4">
        {products.map(item => (
          <div
            key={item.id}
            className="w-full min-w-0 sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-3rem)/4)]"
          >
            <ProductCard product={item} />
          </div>
        ))}
      </div>
    </>
  )
}

export default async function ProductPage(props: PageProps) {
  return (
    <Layout>
      <div className="bg-slate-50 py-10">
        <div className="container mx-auto px-4">
          <header className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">选购中心</h1>
            </div>
            <Link href="/" className="text-sky-600 hover:text-sky-700 text-sm font-semibold">
              返回首页
            </Link>
          </header>
          <Suspense>
            <ProductDetail searchParams={props.searchParams} />
          </Suspense>
        </div>
      </div>
    </Layout>
  )
}
