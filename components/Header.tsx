'use client'

import { getCart } from '@/actions/cart'
import { useAuth } from '@/contexts/authContext'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const naviLink = 'text-gray-700 hover:text-sky-600'

export default function Header() {
  const { user, logout } = useAuth()
  const islogin = Boolean(user)
  const [cartNum, setCartNum] = useState(0)

  useEffect(() => {
    let ignore = false

    const fetchCartNum = async () => {
      if (user) {
        const res = await getCart()
        if (!ignore) {
          if (res.success && res.data) {
            setCartNum(res.data.length)
          } else {
            setCartNum(0)
          }
        }
      }
    }

    fetchCartNum()

    // 监听购物车数据变动事件（删除、添加商品等）
    const handleCartUpdate = (e: Event) => {
      const customEvent = e as CustomEvent<{ count?: number }>
      if (typeof customEvent.detail?.count === 'number') {
        setCartNum(customEvent.detail.count)
      } else {
        fetchCartNum()
      }
    }

    window.addEventListener('cart-updated', handleCartUpdate)
    return () => {
      ignore = true
      window.removeEventListener('cart-updated', handleCartUpdate)
    }
  }, [user])

  return (
    <header className="bg-white shadow-md sticky top-0 z-50 ">
      <div className="mx-auto max-w-6xl h-14 flex items-center px-4 gap-6">
        <Link href="/" className="text-xl font-bold text-sky-600">
          Shopping
        </Link>
        <div className="flex border border-gray-300 rounded flex-1">
          <input
            type="text"
            placeholder="search for something"
            className="outline-none border-0 px-3 py-2 min-w-0 flex-1"
          />
          <button className="bg-sky-600 text-white px-3 py-2 rounded-r text-sm border-gray-300">
            搜索
          </button>
        </div>
        <div className="flex items-center gap-5 text-sm">
          {islogin ? (
            <>
              <Link href="/products" className={naviLink}>
                商品
              </Link>
              <Link href="/dashboard" className={naviLink}>
                控制台
              </Link>
              <Link href="/orders" className={naviLink}>
                我的订单
              </Link>
              <Link href="/profile" className={naviLink}>
                个人中心
              </Link>
              <button className={naviLink} onClick={logout}>
                退出登录
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={naviLink}>
                登陆
              </Link>
              <Link href="/register" className={naviLink}>
                注册
              </Link>
            </>
          )}
          <Link href="/cart" className="transition-opacity hover:opacity-70 relative">
            <Image src="/icons/cart.png" alt="购物车" width={24} height={24} className="h-6 w-6" />
            {cartNum > 0 && (
              <span className="absolute -right-3 -top-2.5 flex h-5 min-w-5 items-center justify-center bg-red-500 text-white text-xs px-1 font-semibold rounded-full">
                {cartNum}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
