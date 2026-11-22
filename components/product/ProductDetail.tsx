'use client'
import { addCart } from '@/actions/cart'
import { useAuth } from '@/contexts/authContext'
import { Detail, Product, QuestionWithAnswers } from '@/types'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { AskEveryone } from './AskEveryOne'

export default function ProductDetail({
  product,
  detail,
  qaList,
}: {
  product: Product
  detail: Detail | null
  qaList: QuestionWithAnswers[]
}) {
  const [selected, setSelected] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { user } = useAuth()
  const router = useRouter()

  const handleAddCart = async () => {
    if (!user) {
      router.replace('/login')
      return
    }
    const res = await addCart(
      product.name,
      product.id,
      product.images?.split(',')[selected] || product.image || '',
      product.category || '',
      quantity,
      product.price || 0
    )
    if (res?.success) {
      // 触发广播事件，通知 Header 即时同步购物车数量
      window.dispatchEvent(new Event('cart-updated'))
      alert('添加成功')
    } else {
      alert(res?.message || '添加失败')
    }
  }
  return (
    <div>
      {/* 商品详情信息 */}
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:flex-1">
          <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={product.images?.split(',')[selected] || (product.image as string)}
              alt="product"
              fill
              sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,25vw"
            />
          </div>
          <div className="mt-4 flex gap-3">
            {product.images?.split(',').map((img, index) => (
              <div
                className={`relative rounded-lg aspect-square min-h-0 flex-1 overflow-hidden  border-2 ${selected === index ? 'border-sky-600' : 'border-transparent'}`}
                key={index}
                onClick={() => setSelected(index)}
              >
                <Image
                  src={img}
                  alt="product"
                  fill
                  sizes="(max-width:768px) 100vw,(max-width:1200px) 50vw,25vw"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="lg:flex-1 space-y-6">
          <div>
            <p className="text-sm font-medium text-sky-600">{product.category}</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">{product.name}</h1>
          </div>
          <div className="flex flex-wrap items-end gap-3">
            <span className="text-4xl font-bold text-red-600">¥{product.price}</span>
            <span className="text-lg text-slate-400 line-through">¥{product.originalPrice}</span>
          </div>

          <div className="flex flex-wrap gap-6 text-slate-600">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">⭐</span>
              <span className="font-medium text-slate-800">{product.rating}</span>
              <span className="text-slate-400">({product.reviewCount} 条评价)</span>
            </div>
            <span>品牌 · {product.brand}</span>
            <span>库存 {product.stock}</span>
          </div>
          <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-5 text-slate-700 lading-relaxed">
            {product.description}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-slate-700">数量</span>
            <div className="flex items-center rounded-lg border border-slate-200 bg-white">
              <div
                className="px-4 py-2 hover:bg-slate-50"
                onClick={() => {
                  setQuantity(quantity > 1 ? quantity - 1 : 1)
                }}
              >
                -
              </div>
              <span className="w-16 border-x border-slate-200 py-2 text-center text-sm">
                {quantity}
              </span>
              <div
                className="px-4 py-2 hover:bg-slate-50"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              className="flex-1 rounded-xl bg-sky-600 py-3.5 font-semibold text-white hover:bg-sky-700"
              onClick={handleAddCart}
            >
              加入购物车
            </button>
            <button className="flex-1 rounded-xl bg-red-600 py-3.5 font-semibold text-white hover:bg-red-700">
              立即购买
            </button>
          </div>

          <div className="flex flex-wrap gap-3 rounded-xl border border-slate-100 bg-white p-4 text-sm text-slate-600 sm:flex-nowrap">
            {['正品保证', '极速发货', '7天退换', '在线客服'].map(t => (
              <div className="flex w-[calc(50%-0.375rem)] items-center gap-2" key={t}>
                {t}
              </div>
            ))}
          </div>

          {detail && (
            <>
              {detail.tag && (
                <div className="space-y-5 border-t border-slate-100 pt-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900">核心参数</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      以下为演示占位，后续可对接商品 SKU 与规格库。
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {detail.tag.split(',').map(label => (
                        <span
                          key={label}
                          className="rounded border border-slate-200/80 bg-slate-50/90 px-3 py-1.5 text-xs font-medium text-slate-700"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {detail.spec && (
                <div className="rounded-xl border border-slate-100 p-5 bg-white">
                  <h3 className="text-sm font-semibold text-slate-900">规格摘要</h3>
                  {detail.spec.split(',').map((spec, index) => (
                    <div
                      key={spec}
                      className="flex flex-wrap items-baseline justify-between py-3 mt-2"
                    >
                      <div className="text-slate-500">{spec}</div>
                      <div className="text-right font-medium text-slate-800">
                        {detail.specValue?.split(',')[index]}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {/* 问大家模块 */}
      <div className="mt-5">
        <AskEveryone qaList={qaList} productId={product.id} />
      </div>
    </div>
  )
}
