'use client'
import { Product } from '@/types'
import { useEffect, useState } from 'react'
import ProductCard from '../ProductCard'
import { getFeaturedProducts } from '@/actions/featured'

function isAtBottom(gap: number) {
  const root = document.scrollingElement ?? document.documentElement
  return root.scrollTop + window.innerHeight >= root.scrollHeight - gap
}

export function Infinite({ initialData }: { initialData: Product[] }) {
  const [products, setProducts] = useState(initialData)
  const [hasMore, setHasMore] = useState<boolean>(true)
  const [skip, setSkip] = useState<number>(12)

  useEffect(() => {
    if (!hasMore) return

    const load = async () => {
      const data = await getFeaturedProducts(skip)
      if (data.length < 12) {
        setHasMore(false)
      }
      setProducts([...products, ...data])
      setSkip(skip + 12)
    }

    const tick = () => {
      const bottom = isAtBottom(100)
      if (bottom) {
        load()
      }
    }

    window.addEventListener('scroll', tick)
    return () => window.removeEventListener('scroll', tick)
  }, [skip, hasMore, products])

  return (
    <div className="flex flex-wrap gap-6">
      {products.map(p => (
        <div
          key={p.id}
          className="min-w-0 w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
        >
          <ProductCard product={p} />
        </div>
      ))}
    </div>
  )
}
