import Layout from '@/components/Layout'
import Pagination from '@/components/product/Pagination'
import SideBar from '@/components/product/SideBar'
import ProductCard from '@/components/ProductCard'
import prisma from '@/lib/prisma'
import { Product } from '@/types'
import Link from 'next/link'
import { Suspense } from 'react'

const PAGE_SIZE = 12

interface PageProps {
  searchParams: Promise<{ page?: string; category?: string }>
}

async function ProductDetail({ searchParams }: PageProps) {
  const { category, page } = await searchParams
  const categoryId = category ? Number(category) : undefined
  const where = category ? { categoryId: category } : undefined

  const total = await prisma.products.count({ where })
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const parsedPage = Number(page)
  const rawPage = Number.isInteger(parsedPage) && parsedPage >= 1 ? parsedPage : 1
  const currentPage = Math.min(rawPage, totalPages)

  const products: Product[] = await prisma.products.findMany({
    where,
    skip: (currentPage - 1) * PAGE_SIZE,
    take: PAGE_SIZE,
    orderBy: { id: 'asc' },
  })

  return (
    <>
      <SideBar activeId={categoryId} />
      {products.length === 0 ? (
        <div className="rounded-xl border border-slate-100 bg-white py-16 text-center text-sm text-slate-400">
          该分类下暂无商品
        </div>
      ) : (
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
      )}
      <Pagination total={total} currentPage={currentPage} pageSize={PAGE_SIZE} />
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
