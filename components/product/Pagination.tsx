'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { FormEvent, useState } from 'react'

interface PaginationProps {
  total: number
  currentPage: number
  pageSize?: number
}

/**
 * 计算分页页码列表：最多展示 7 个位置，超出部分使用省略号折叠
 */
function getPageItems(currentPage: number, totalPages: number): Array<number | '...'> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, '...', totalPages]
  }

  if (currentPage >= totalPages - 3) {
    return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages]
  }

  return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages]
}

const btnBase =
  'flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-sm transition select-none'
const btnDefault =
  'border-slate-200 bg-white text-slate-600 hover:border-sky-400 hover:text-sky-600'
const btnDisabled = 'pointer-events-none border-slate-200/70 bg-slate-100 text-slate-300'

export default function Pagination({ total, currentPage, pageSize = 12 }: PaginationProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [jumpValue, setJumpValue] = useState('')

  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const pageItems = getPageItems(currentPage, totalPages)

  const buildPageHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set('page', String(page))
    return `${pathname}?${params.toString()}`
  }

  const handleJump = (e: FormEvent) => {
    e.preventDefault()
    const parsed = Number(jumpValue.trim())
    if (!Number.isFinite(parsed) || jumpValue.trim() === '') return

    const targetPage = Math.min(Math.max(1, Math.floor(parsed)), totalPages)
    setJumpValue('')
    router.push(buildPageHref(targetPage))
  }

  if (total === 0) {
    return null
  }

  return (
    <div className="mt-10 flex flex-col items-center justify-between gap-4 text-sm text-slate-500 sm:flex-row">
      <div className="whitespace-nowrap">
        共 <span className="font-medium text-slate-700">{total}</span> 件，每页{' '}
        <span className="font-medium text-slate-700">{pageSize}</span> 件
      </div>

      <nav aria-label="分页导航" className="flex flex-wrap items-center justify-center gap-2">
        {currentPage <= 1 ? (
          <span className={`${btnBase} ${btnDisabled} px-3`}>上一页</span>
        ) : (
          <Link href={buildPageHref(currentPage - 1)} className={`${btnBase} ${btnDefault} px-3`}>
            上一页
          </Link>
        )}

        {pageItems.map((item, idx) => {
          if (item === '...') {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="flex h-9 min-w-7 items-center justify-center text-sm text-slate-400 select-none"
              >
                ...
              </span>
            )
          }

          const isActive = item === currentPage
          return isActive ? (
            <span
              key={item}
              aria-current="page"
              className={`${btnBase} border-sky-500 bg-sky-500 font-semibold text-white shadow-sm`}
            >
              {item}
            </span>
          ) : (
            <Link key={item} href={buildPageHref(item)} className={`${btnBase} ${btnDefault}`}>
              {item}
            </Link>
          )
        })}

        {currentPage >= totalPages ? (
          <span className={`${btnBase} ${btnDisabled} px-3`}>下一页</span>
        ) : (
          <Link href={buildPageHref(currentPage + 1)} className={`${btnBase} ${btnDefault} px-3`}>
            下一页
          </Link>
        )}
      </nav>

      <form onSubmit={handleJump} className="flex items-center gap-2 whitespace-nowrap">
        <span>跳至</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={jumpValue}
          onChange={e => setJumpValue(e.target.value)}
          placeholder="页码"
          aria-label="跳转页码"
          className="h-9 w-14 rounded-lg border border-slate-200 bg-white px-2 text-center text-sm text-slate-700 outline-none transition placeholder:text-slate-300 focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <button
          type="submit"
          className="h-9 cursor-pointer rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-600 transition hover:border-sky-400 hover:text-sky-600"
        >
          确定
        </button>
      </form>
    </div>
  )
}
