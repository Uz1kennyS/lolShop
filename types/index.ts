export interface Category {
  id: number
  name: string
  slug: string | null
  iconUrl: string | null
}
//商品类型
export interface Product {
  id: number
  name: string
  description: string | null
  price: number | null
  originalPrice: number | null
  image: string | null
  images: string | null
  category: string | null
  categoryId: string | null
  stock: string | null
  rating: number | null
  reviewCount: number | null
  brand: string | null
  createdAt: string | null
}
//商品详情
export interface Detail {
  id: number
  name: string
  tag: string | null
  spec: string | null
  productId: number | null
  specValue: string | null
}

//购物车商品
export interface CartType {
  name: string
  id: number
  productId: number
  count: number
  price: number
  category: string
  userId: number
  image: string
}

// 用户信息（安全返回，不含密码）
export interface User {
  id: number
  name: string
  email: string
}

// 注册请求参数
export interface RegisterRequest {
  username: string
  email: string
  password: string
}

// 登录请求参数
export interface LoginRequest {
  email: string
  password: string
}

// 认证响应结构（支持携带用户信息或 Token）
export interface AuthResponse {
  success: boolean
  message: string
  user?: User
  token?: string
}

// 通用 API 响应类型
export interface ApiResponse<T = unknown> {
  success: boolean
  message: string
  data?: T
}

// 回答项类型
export interface AnswerItem {
  a_id: number
  q_id: number
  content: string
  helpful: number | null
}

// 包含回答列表的问题类型
export interface QuestionWithAnswers {
  q_id: number
  productId: number
  question: string
  answers: AnswerItem[]
}

//订单类型
export type OrderStatus = 'pending' | 'shipped' | 'completed' | 'cancelled'
export interface OrderType {
  id: number
  orderNo: string
  createdAt: Date
  status: OrderStatus
  statusLabel: string
  total: number
  name: string
  spec: string
  qty: number
  price: number
  recipient: string
  address: string
  payment: string
  express: string
  userId: number
}

// 收货地址类型
export interface AddressType {
  id: number
  tag: string
  isDefault: boolean
  name: string
  tel: string
  address: string
  userId: number
}
