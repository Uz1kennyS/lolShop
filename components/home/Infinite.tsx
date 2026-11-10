'use client'
import { Product } from '@/types'
import { useState } from 'react'
import ProductCard from '../ProductCard'

function isAtBottom(gap: number) {
  const root = document.scrollingElement ?? document.documentElement
  return root.scrollTop + window.innerHeight >= root.scrollHeight - gap
}

export function Infinite({ initialData }: { initialData: Product[] }) {
  const [products, setProducts] = useState(initialData)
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
