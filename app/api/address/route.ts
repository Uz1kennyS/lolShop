import { NextResponse } from 'next/server'
import prisma from '@/lib/prisma'
import { withAuth } from '@/lib/auth'

interface ParsedAddressInput {
  tag: string
  name: string
  tel: string
  address: string
  isDefault: boolean
}

function parseAddressInput(
  body: Record<string, unknown>
): { data: ParsedAddressInput } | { error: string } {
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const tel = typeof body.tel === 'string' ? body.tel.trim() : ''
  const address = typeof body.address === 'string' ? body.address.trim() : ''
  const tag = typeof body.tag === 'string' && body.tag.trim() ? body.tag.trim() : '家'
  const isDefault = Boolean(body.isDefault)

  if (!name || !tel || !address) {
    return { error: '收件人、联系电话和详细地址不能为空' }
  }

  if (!/^1[3-9]\d{9}$/.test(tel)) {
    return { error: '请输入有效的 11 位手机号码' }
  }

  return {
    data: { tag, name, tel, address, isDefault },
  }
}

/**
 * 获取当前登录用户的收货地址列表（默认地址排在最前）
 */
export const GET = withAuth(async user => {
  try {
    const addresses = await prisma.address.findMany({
      where: {
        userId: user.id,
      },
      orderBy: [{ isDefault: 'desc' }, { id: 'desc' }],
    })

    return NextResponse.json({ success: true, data: addresses }, { status: 200 })
  } catch {
    return NextResponse.json({ success: false, message: '获取收货地址失败' }, { status: 500 })
  }
})

/**
 * 新增收货地址
 */
export const POST = withAuth(async (user, request) => {
  try {
    const body = await request.json()
    const parsed = parseAddressInput(body ?? {})
    if ('error' in parsed) {
      return NextResponse.json({ success: false, message: parsed.error }, { status: 400 })
    }

    const { tag, isDefault, name, tel, address } = parsed.data

    const created = await prisma.$transaction(async tx => {
      if (isDefault) {
        await tx.address.updateMany({
          where: { userId: user.id, isDefault: true },
          data: { isDefault: false },
        })
      }

      return tx.address.create({
        data: {
          tag,
          isDefault,
          name,
          tel,
          address,
          userId: user.id,
        },
      })
    })

    return NextResponse.json(
      { success: true, message: '新增地址成功', data: created },
      { status: 201 }
    )
  } catch {
    return NextResponse.json({ success: false, message: '新增收货地址失败' }, { status: 500 })
  }
})

/**
 * 修改收货地址
 */
export const PUT = withAuth(async (user, request) => {
  try {
    const { searchParams } = new URL(request.url)
    const body = await request.json()
    const addressId = Number(body?.id ?? searchParams.get('id'))

    if (!Number.isInteger(addressId) || addressId <= 0) {
      return NextResponse.json({ success: false, message: '无效的地址 ID' }, { status: 400 })
    }

    const parsed = parseAddressInput(body ?? {})
    if ('error' in parsed) {
      return NextResponse.json({ success: false, message: parsed.error }, { status: 400 })
    }

    const { tag, isDefault, name, tel, address } = parsed.data

    const updated = await prisma.$transaction(async tx => {
      const existing = await tx.address.findFirst({
        where: { id: addressId, userId: user.id },
      })

      if (!existing) {
        return null
      }

      if (isDefault) {
        await tx.address.updateMany({
          where: { userId: user.id, isDefault: true, id: { not: addressId } },
          data: { isDefault: false },
        })
      }

      return tx.address.update({
        where: { id: addressId },
        data: {
          tag,
          isDefault,
          name,
          tel,
          address,
        },
      })
    })

    if (!updated) {
      return NextResponse.json({ success: false, message: '地址不存在或无权修改' }, { status: 404 })
    }

    return NextResponse.json(
      { success: true, message: '修改地址成功', data: updated },
      { status: 200 }
    )
  } catch {
    return NextResponse.json({ success: false, message: '修改收货地址失败' }, { status: 500 })
  }
})

export const PATCH = PUT

/**
 * 删除收货地址（支持 ?id=1 或请求体 { id: 1 }）
 */
export const DELETE = withAuth(async (user, request) => {
  try {
    const { searchParams } = new URL(request.url)
    let rawId: unknown = searchParams.get('id')

    if (!rawId) {
      try {
        const body = await request.json()
        rawId = body?.id
      } catch {
        // 无请求体时忽略解析错误，后续统一按参数缺失处理
      }
    }

    const addressId = Number(rawId)
    if (!Number.isInteger(addressId) || addressId <= 0) {
      return NextResponse.json({ success: false, message: '无效的地址 ID' }, { status: 400 })
    }

    const res = await prisma.address.deleteMany({
      where: {
        id: addressId,
        userId: user.id,
      },
    })

    if (res.count === 0) {
      return NextResponse.json({ success: false, message: '地址不存在或无权删除' }, { status: 404 })
    }

    return NextResponse.json({ success: true, message: '删除成功' }, { status: 200 })
  } catch {
    return NextResponse.json({ success: false, message: '删除收货地址失败' }, { status: 500 })
  }
})
