// 用户状态
export type UserStatus = 'guest' | 'logged_in' | 'member' | 'manager'

// 商品类型
export type ProductType = 'ready_to_wear' | 'semi_custom' | 'full_custom' | 'accessory' | 'gift_card'

// 订单状态
export type OrderStatus = 
  | 'pending_pay'
  | 'pending_claim'
  | 'pending_measure'
  | 'measure_reviewing'
  | 'in_production'
  | 'pending_ship'
  | 'shipped'
  | 'completed'
  | 'closed'
  | 'after_sale'

// 生产进度节点
export type ProductionNode = 
  | 'size_confirmed'
  | 'pattern_making'
  | 'sample_making'
  | 'sample_adjusting'
  | 'fabric_checking'
  | 'handcraft_processing'
  | 'garment_making'
  | 'post_processing'
  | 'quality_check'
  | 'shipping'

// 页面状态
export type PageStatus = 'loading' | 'success' | 'empty' | 'error' | 'unauthorized'

// 用户对象
export interface User {
  userId: string
  nickname: string
  avatar: string
  mobile: string
  memberLevel: string
  memberName: string
  isManager: boolean
  coinBalance: number
}

// 商品对象
export interface Product {
  productId: string
  type: ProductType
  name: string
  subTitle: string
  cover: string
  images: string[]
  tags: string[]
  basePrice: number
  priceMin: number
  priceMax: number
  salesCount: number
  supportSemiCustom: boolean
  supportGift: boolean
  estimatedDays: number
  stockStatus: 'in_stock' | 'out_of_stock' | 'pre_order'
  gender?: 'male' | 'female'
}

// SKU 对象
export interface SKU {
  skuId: string
  size: string
  color: string
  stock: number
  price: number
}

// 订单金额
export interface OrderAmount {
  productAmount: number
  shippingFee: number
  discountAmount: number
  payAmount: number
}

// 定制选项记录
export interface CustomSelection {
  category: string  // 分类名称：版型、面料、工艺等
  items: {
    label: string   // 选项名称
    value: string   // 选择的值
    priceDiff?: number  // 价格差异
  }[]
}

// 订单对象
export interface Order {
  orderId: string
  orderNo: string
  orderType: ProductType
  status: OrderStatus
  productInfo: Product
  amount: OrderAmount
  measureStatus: 'pending' | 'submitted' | 'approved' | 'rejected'
  createdAt: string
  addressInfo: Address
  progressNodes: ProgressNode[]
  customDetails?: CustomSelection[]  // 定制详情
}

// 进度节点
export interface ProgressNode {
  nodeName: string
  nodeStatus: 'pending' | 'in_progress' | 'completed'
  completedAt?: string
  description?: string
}

// 内容作者
export interface PostAuthor {
  userId: string
  nickname: string
  avatar: string
}

// 内容对象
export interface Post {
  postId: string
  title: string
  content: string
  images: string[]
  author: PostAuthor
  topic: string
  likeCount: number
  commentCount: number
  publishTime: string
  liked: boolean
  collected: boolean
}

// 活动对象
export interface Activity {
  activityId: string
  title: string
  status: 'upcoming' | 'ongoing' | 'ended'
  cover: string
  startTime: string
  city: string
  quota: number
  signedCount: number
  canApply: boolean
  description?: string
}

// 地址对象
export interface Address {
  addressId: string
  name: string
  mobile: string
  province: string
  city: string
  district: string
  detail: string
  isDefault: boolean
}

// 购物车项
export interface CartItem {
  cartItemId: string
  product: Product
  sku: SKU
  quantity: number
  selected: boolean
  isValid: boolean
}

// 首页配置
export interface HomeConfig {
  banner: {
    image: string
    headline: string
    subHeadline: string
  }
  quickEntries: QuickEntry[]
  hotPosts: Post[]
  recommendProducts: Product[]
  activities: Activity[]
}

// 快捷入口
export interface QuickEntry {
  icon: string
  label: string
  path: string
  params?: Record<string, string>
}

// 定制选项
export interface CustomOption {
  key: string
  label: string
  required: boolean
  options: {
    value: string
    label: string
    priceDiff?: number
    disabled?: boolean
  }[]
}

// 量体数据
export interface MeasureData {
  height: number
  weight: number
  bust: number
  waist: number
  hip: number
  shoulder: number
  sleeveLength: number
  garmentLength: number
  neck: number
  wrist: number
  photos?: {
    front?: string
    side?: string
    back?: string
  }
}
