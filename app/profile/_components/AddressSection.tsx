'use client'

import { useAuth } from '@/contexts/authContext'
import type { AddressType } from '@/types'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const PRESET_TAGS = ['家', '公司', '单位', '学校']

export default function AddressSection() {
  const { user } = useAuth()
  const [addresses, setAddresses] = useState<AddressType[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<AddressType | null>(null)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [formError, setFormError] = useState('')
  const [tag, setTag] = useState('家')
  const [name, setName] = useState('')
  const [tel, setTel] = useState('')
  const [address, setAddress] = useState('')
  const [isDefault, setIsDefault] = useState(false)

  useEffect(() => {
    let ignore = false

    async function fetchAddresses() {
      if (!user) {
        setAddresses([])
        return
      }
      setLoading(true)
      setError('')
      try {
        const res = await fetch('/api/address')
        const json = await res.json()
        if (!ignore) {
          if (res.ok && json.success) {
            setAddresses(json.data ?? [])
          } else {
            setError(json.message || '获取收货地址失败')
          }
        }
      } catch {
        if (!ignore) {
          setError('网络错误，获取收货地址失败')
        }
      } finally {
        if (!ignore) {
          setLoading(false)
        }
      }
    }

    fetchAddresses()

    return () => {
      ignore = true
    }
  }, [user])

  const resetForm = () => {
    setEditingId(null)
    setTag('家')
    setName('')
    setTel('')
    setAddress('')
    setIsDefault(false)
    setFormError('')
  }

  const openAddModal = () => {
    resetForm()
    setIsModalOpen(true)
  }

  const openEditModal = (item: AddressType) => {
    setEditingId(item.id)
    setTag(item.tag)
    setName(item.name)
    setTel(item.tel)
    setAddress(item.address)
    setIsDefault(item.isDefault)
    setFormError('')
    setIsModalOpen(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError('')

    const trimmedName = name.trim()
    const trimmedTel = tel.trim()
    const trimmedAddress = address.trim()
    const trimmedTag = tag.trim() || '家'

    if (!trimmedName || !trimmedTel || !trimmedAddress) {
      setFormError('请完整填写收件人、联系电话和详细地址')
      return
    }

    if (!/^1[3-9]\d{9}$/.test(trimmedTel)) {
      setFormError('请输入有效的 11 位手机号码')
      return
    }

    const isEditing = editingId !== null
    setSubmitting(true)
    try {
      const res = await fetch('/api/address', {
        method: isEditing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...(isEditing ? { id: editingId } : {}),
          tag: trimmedTag,
          name: trimmedName,
          tel: trimmedTel,
          address: trimmedAddress,
          isDefault,
        }),
      })
      const json = await res.json()
      if (res.ok && json.success && json.data) {
        const savedItem: AddressType = json.data
        setAddresses(prev => {
          const base = savedItem.isDefault
            ? prev.map(item => ({ ...item, isDefault: false }))
            : prev
          const next = isEditing
            ? base.map(item => (item.id === savedItem.id ? savedItem : item))
            : [...base, savedItem]
          return next.sort((a, b) => {
            if (a.isDefault !== b.isDefault) return a.isDefault ? -1 : 1
            return b.id - a.id
          })
        })
        resetForm()
        setIsModalOpen(false)
      } else {
        setFormError(json.message || (isEditing ? '修改地址失败' : '新增地址失败'))
      }
    } catch {
      setFormError(isEditing ? '网络错误，修改地址失败' : '网络错误，新增地址失败')
    } finally {
      setSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!deleteTarget || deletingId) return
    const targetId = deleteTarget.id
    setDeletingId(targetId)
    setError('')
    try {
      const res = await fetch(`/api/address?id=${targetId}`, { method: 'DELETE' })
      const json = await res.json()
      if (res.ok && json.success) {
        setAddresses(prev => prev.filter(item => item.id !== targetId))
        setDeleteTarget(null)
      } else {
        setError(json.message || '删除地址失败')
        setDeleteTarget(null)
      }
    } catch {
      setError('网络错误，删除地址失败')
      setDeleteTarget(null)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <section className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">收货地址</h2>
      <p className="mt-1 text-sm text-slate-500">默认地址将用于结算页；以下为您的常用地址。</p>

      {error && (
        <div className="mt-4 rounded-xl border border-rose-100 bg-rose-50 px-4 py-2.5 text-sm text-rose-700">
          {error}
        </div>
      )}

      {!user ? (
        <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
          <p className="text-sm text-slate-500">登录后即可查看和管理您的收货地址</p>
          <Link
            href="/login"
            className="mt-3 inline-block rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            去登录
          </Link>
        </div>
      ) : loading ? (
        <div className="mt-5 py-8 text-center text-sm text-slate-400">正在加载收货地址...</div>
      ) : (
        <>
          {addresses.length === 0 ? (
            <div className="mt-5 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 py-8 text-center text-sm text-slate-400">
              暂无收货地址，点击下方按钮添加
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {addresses.map(item => (
                <li
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-slate-200"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-600">
                        {item.tag}
                      </span>
                      {item.isDefault && (
                        <span className="rounded bg-sky-100 px-2 py-0.5 text-xs font-medium text-sky-700">
                          默认
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => openEditModal(item)}
                        disabled={deletingId === item.id}
                        className="text-xs font-medium text-sky-600 transition hover:text-sky-700 disabled:opacity-50"
                      >
                        编辑
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        disabled={deletingId === item.id}
                        className="text-xs font-medium text-slate-400 transition hover:text-rose-600 disabled:opacity-50"
                      >
                        删除
                      </button>
                    </div>
                  </div>
                  <p className="mt-2 font-semibold text-slate-900">
                    {item.name} · {item.tel}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{item.address}</p>
                </li>
              ))}
            </ul>
          )}

          <button
            type="button"
            onClick={openAddModal}
            className="mt-4 w-full rounded-xl border border-dashed border-sky-300 bg-sky-50/30 py-3 text-sm font-semibold text-sky-600 transition hover:border-sky-400 hover:bg-sky-50"
          >
            + 新增地址
          </button>
        </>
      )}

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-[1px]"
          onClick={() => !submitting && setIsModalOpen(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                {editingId !== null ? '编辑收货地址' : '新增收货地址'}
              </h3>
              <button
                type="button"
                onClick={() => !submitting && setIsModalOpen(false)}
                className="text-sm text-slate-400 hover:text-slate-600"
              >
                关闭
              </button>
            </div>

            {formError && (
              <div className="mt-4 rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-sm text-rose-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">地址标签</label>
                <div className="mb-2 flex flex-wrap gap-2">
                  {PRESET_TAGS.map(preset => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setTag(preset)}
                      className={`rounded-lg px-3 py-1 text-xs font-medium transition ${
                        tag === preset
                          ? 'bg-sky-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={tag}
                  onChange={e => setTag(e.target.value)}
                  placeholder="自定义标签（如：家、公司）"
                  maxLength={32}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">收件人</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="请输入收件人姓名"
                  maxLength={64}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">联系电话</label>
                <input
                  type="tel"
                  value={tel}
                  onChange={e => setTel(e.target.value)}
                  placeholder="请输入 11 位手机号码"
                  maxLength={11}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">详细地址</label>
                <textarea
                  rows={3}
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                  placeholder="请输入省市区及详细街道门牌号"
                  maxLength={255}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={isDefault}
                  onChange={e => setIsDefault(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
                />
                设为默认收货地址
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-sky-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-sky-700 disabled:opacity-50"
                >
                  {submitting ? '保存中...' : editingId !== null ? '保存修改' : '保存地址'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur-[1px]"
          onClick={() => !deletingId && setDeleteTarget(null)}
        >
          <div
            className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900">确认删除收货地址</h3>
            <p className="mt-2 text-sm text-slate-500">
              确定要删除以下收货地址吗？删除后将无法恢复。
            </p>
            <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3.5 text-sm">
              <div className="flex items-center gap-2">
                <span className="rounded bg-slate-200/70 px-2 py-0.5 text-xs font-medium text-slate-600">
                  {deleteTarget.tag}
                </span>
                {deleteTarget.isDefault && (
                  <span className="rounded bg-sky-100 px-2 py-0.5 text-xs font-medium text-sky-700">
                    默认
                  </span>
                )}
              </div>
              <p className="mt-2 font-semibold text-slate-900">
                {deleteTarget.name} · {deleteTarget.tel}
              </p>
              <p className="mt-1 text-slate-500">{deleteTarget.address}</p>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={deletingId !== null}
                onClick={() => setDeleteTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                取消
              </button>
              <button
                type="button"
                disabled={deletingId !== null}
                onClick={handleConfirmDelete}
                className="rounded-xl bg-rose-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-rose-700 disabled:opacity-50"
              >
                {deletingId !== null ? '删除中...' : '确认删除'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
