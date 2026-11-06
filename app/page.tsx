import HomeBanner from '@/components/home/HomeBanner'
import HomeCategoryRow from '@/components/home/HomeCategoryRow'
import HomeFeatured from '@/components/home/HomeFeatured'
import Layout from '@/components/Layout'
import { Suspense } from 'react'

export default function Home() {
  return (
    <Layout>
      <HomeBanner />
      <Suspense fallback={<div>Loading categories...</div>}>
        <HomeCategoryRow />
        <HomeFeatured />
      </Suspense>
    </Layout>
  )
}
