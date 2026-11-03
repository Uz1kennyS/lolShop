export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="container mx-auto px-4 py-14">
        <div className="flex flex-col gap-10 md:flex-row md:items-start">
          <div className="min-w-0 md:flex-1">
            <p className="text-lg font-bold text-white">Shopping~</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">Shopping~</p>
          </div>
          <div className="min-w-0 md:flex-1">
            <h3 className="mb-4 text-sm font-semibold text-slate-300">支付方式</h3>
            <ul className="space-y-2 text-sm">
              <li>货到付款 </li>
              <li> 微信支付 </li>
              <li>支付宝</li>
              <li>银行卡</li>
            </ul>
          </div>
          <div className="min-w-0 md:flex-1">
            <h3 className="mb-4 text-sm font-semibold text-slate-300">售后服务</h3>
            <ul className="space-y-2 text-sm">
              <li>售后政策</li>
              <li> 价格保护 </li>
              <li>退款说明</li>
              <li>返修流程</li>
            </ul>
          </div>
          <div className="min-w-0 md:flex-1">
            <h3 className="mb-4 text-sm font-semibold text-slate-300">技术栈</h3>
            <ul className="space-y-2 text-sm">
              <li>Nextjs</li>
              <li> TailwindCss</li>
              <li>ts</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
