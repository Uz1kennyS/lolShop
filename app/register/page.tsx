'use client'
import Layout from '@/components/Layout'
import { AuthResponse } from '@/types'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState<number | null>(null)
  const router = useRouter()

  useEffect(() => {
    // 监听浏览器后退/前进缓存 (bfcache)，若从缓存恢复则重置倒计时和错误信息
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setCountdown(null)
        setError('')
      }
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => {
      window.removeEventListener('pageshow', handlePageShow)
    }
  }, [])

  useEffect(() => {
    if (countdown === null) return

    const timer = setTimeout(() => {
      if (countdown <= 1) {
        setCountdown(null)
        router.replace('/login')
      } else {
        setCountdown(prev => (prev !== null ? prev - 1 : null))
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [countdown, router])

  const handleRegister = async () => {
    if (countdown !== null) return
    setError('')

    // 1. 基础非空校验
    if (!username.trim()) {
      setError('请输入用户名')
      return
    }

    // 2. 邮箱格式校验（包含 @ 且符合邮箱基本结构）
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!email.trim() || !emailRegex.test(email.trim())) {
      setError('请输入有效的邮箱地址')
      return
    }

    // 3. 密码长度校验（至少 6 位）
    if (!password) {
      setError('请输入密码')
      return
    }
    if (password.length < 6) {
      setError('密码长度至少为 6 位')
      return
    }

    try {
      const res = await fetch('/api/auth/register', {
        method: 'post',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: username.trim(), email: email.trim(), password }),
      })
      const data: AuthResponse = await res.json()
      if (data.success) {
        setError('')
        setCountdown(3)
        setUsername('')
        setEmail('')
        setPassword('')
      } else {
        setError(data.message)
      }
    } catch {
      setError('网络请求失败，请稍后重试')
    }
  }

  return (
    <Layout>
      <div className="flex min-h-[70vh] items-center justify-center overflow-hidden ">
        <div className="relative overflow-hidden rounded-3xl border border-white/80 bg-white/95 p-8 sm:p-10 w-full max-w-md">
          <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-sky-400 via-cyan-400 to-sky-500" />
          <div className="text-center">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              注册账号
            </h1>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-slate-500">
              支持qq邮箱、163邮箱、Gmail邮箱
            </p>
          </div>{' '}
          {error && (
            <div className="mt-6 rounded-xl border border-red-100 bg-red-50/90 px-4 py-3 text-sm text-red-800 shadow-sm">
              {error}
            </div>
          )}
          {countdown !== null && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/90 px-4 py-3 text-sm text-emerald-800 shadow-sm flex items-center justify-between">
              <span>注册成功！将在 {countdown} 秒后跳转...</span>
              <Link
                href="/login"
                replace
                onClick={() => setCountdown(null)}
                className="underline font-semibold hover:text-emerald-950"
              >
                立即前往
              </Link>
            </div>
          )}
          <div className="mt-8 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">用户名</label>

              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-2.5 text-slate-900 shadow-inner shadow-white/50 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-2 focus:ring-sky-500/25"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">邮箱</label>

              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-2.5 text-slate-900 shadow-inner shadow-white/50 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-2 focus:ring-sky-500/25"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                密码(&gt;=6位)
              </label>

              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-xl border border-slate-200/90 bg-slate-50/50 px-4 py-2.5 text-slate-900 shadow-inner shadow-white/50 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-2 focus:ring-sky-500/25"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={countdown !== null}
            className={`mt-8 w-full rounded-xl bg-linear-to-r from-sky-600 to-cyan-600 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 outline-none ring-sky-500/40 transition hover:from-sky-500 hover:to-cyan-500 hover:shadow-sky-500/35 active:scale-[0.99] ${
              countdown !== null ? 'opacity-70 cursor-not-allowed' : ''
            }`}
            onClick={handleRegister}
          >
            {countdown !== null ? `注册成功，${countdown}秒后跳转...` : '注册'}
          </button>
          <p className="mt-8 text-center text-sm text-slate-500">
            已有账号？
            <Link
              href="/login"
              onClick={() => setCountdown(null)}
              className="ml-1 font-semibold text-sky-600 underline decoration-sky-200 underline-offset-4 transition hover:text-sky-700 hover:decoration-sky-400"
            >
              前去登录
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  )
}
