import Image from 'next/image'
import Link from 'next/link'

export default function HomeBanner() {
  return (
    <section className="relative min-h-88 md:min-h-112 overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1920"
          alt="Home Banner"
          fill
          className="object-cover opacity-40"
          unoptimized
          loading="eager"
        />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-900/80 to-sky-900/40"></div>
      </div>
      <div className="relative container mx-auto px-4 py-16 md:py-24 flex flex-col md:flex-row md:items-center gap-10">
        <div className="max-w-xl text-white space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold">Welcome to Our Website</h1>
          <p className="text-lg md:text-xl text-slate-300">
            Discover amazing products and services tailored just for you.
          </p>
          <p className="text-lg text-slate-200 leading-relaxed">
            Next.js 16 Server Actions Route Handlers Cache Components
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="items-center justify-center px-8 py-3 font-semibold text-white"
            >
              进入商城
            </Link>
            <Link
              href="/dashboard"
              className="items-center justify-center px-8 py-3 font-semibold text-white rounded-lg border border-white/30 bg-white/5 hover:bg-white/10"
            >
              控制台
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
