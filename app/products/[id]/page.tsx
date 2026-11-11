import { Suspense } from 'react'

async function ProductInner(params: Promise<{ id: string }>) {
  const { id } = await params
  return <>{id}</>
}

export default function ProductPage(props: any) {
  return (
    <Suspense>
      <ProductInner {...props} />
    </Suspense>
  )
}
