import type { Product, Post, Activity, User, CartItem, Order, HomeConfig, CustomOption } from './types'

// Mock 用户数据
export const mockUser: User = {
  userId: 'u_001',
  nickname: '张女士',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
  mobile: '138****8888',
  memberLevel: 'L3',
  memberName: '知音',
  isManager: false,
  coinBalance: 1200
}

// Mock 商品数据
export const mockProducts: Product[] = [
  {
    productId: 'p_001',
    type: 'ready_to_wear',
    name: '苏绣真丝旗袍',
    subTitle: '东方雅韵系列',
    cover: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&h=1000&fit=crop',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&h=1000&fit=crop',
    ],
    tags: ['新品', '可定制'],
    basePrice: 3999,
    priceMin: 3999,
    priceMax: 6999,
    salesCount: 123,
    supportSemiCustom: true,
    supportGift: true,
    estimatedDays: 15,
    stockStatus: 'in_stock',
    gender: 'female'
  },
  {
    productId: 'p_002',
    type: 'ready_to_wear',
    name: '墨绿织锦缎旗袍',
    subTitle: '复古典雅系列',
    cover: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=1000&fit=crop',
    ],
    tags: ['热销', '限量'],
    basePrice: 4599,
    priceMin: 4599,
    priceMax: 7999,
    salesCount: 89,
    supportSemiCustom: true,
    supportGift: true,
    estimatedDays: 20,
    stockStatus: 'in_stock',
    gender: 'female'
  },
  {
    productId: 'p_003',
    type: 'ready_to_wear',
    name: '玫红牡丹刺绣旗袍',
    subTitle: '花语系列',
    cover: 'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1617019114583-affb34d1b3cd?w=800&h=1000&fit=crop',
    ],
    tags: ['匠心工艺'],
    basePrice: 5299,
    priceMin: 5299,
    priceMax: 8999,
    salesCount: 56,
    supportSemiCustom: true,
    supportGift: false,
    estimatedDays: 25,
    stockStatus: 'in_stock',
    gender: 'female'
  },
  {
    productId: 'p_004',
    type: 'ready_to_wear',
    name: '男士唐装套装',
    subTitle: '君子风华系列',
    cover: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop',
    ],
    tags: ['新品'],
    basePrice: 2999,
    priceMin: 2999,
    priceMax: 5999,
    salesCount: 42,
    supportSemiCustom: true,
    supportGift: true,
    estimatedDays: 15,
    stockStatus: 'in_stock',
    gender: 'male'
  },
  {
    productId: 'p_005',
    type: 'accessory',
    name: '真丝手绣披肩',
    subTitle: '配饰系列',
    cover: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&h=1000&fit=crop',
    ],
    tags: ['配饰'],
    basePrice: 899,
    priceMin: 899,
    priceMax: 1299,
    salesCount: 156,
    supportSemiCustom: false,
    supportGift: true,
    estimatedDays: 7,
    stockStatus: 'in_stock',
    gender: 'female'
  },
  {
    productId: 'p_006',
    type: 'gift_card',
    name: '定制礼品卡',
    subTitle: '送她一份专属的优雅',
    cover: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=500&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&h=1000&fit=crop',
    ],
    tags: ['礼品'],
    basePrice: 5000,
    priceMin: 1000,
    priceMax: 50000,
    salesCount: 78,
    supportSemiCustom: false,
    supportGift: true,
    estimatedDays: 1,
    stockStatus: 'in_stock'
  }
]

// Mock 内容数据
export const mockPosts: Post[] = [
  {
    postId: 'post_001',
    title: '她力量与旗袍审美',
    content: '一篇关于东方女性风格表达的内容，探索现代女性如何通过传统服饰展现自信与优雅。穿上旗袍的那一刻，感受到的不仅是面料的柔软，更是一种文化的传承。',
    images: ['https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop'],
    author: {
      userId: 'u_002',
      nickname: '雅韵女士',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    topic: 'outfit',
    likeCount: 128,
    commentCount: 32,
    publishTime: '2026-03-31 10:00:00',
    liked: false,
    collected: false
  },
  {
    postId: 'post_002',
    title: '旗袍面料指南',
    content: '从真丝到织锦缎，从香云纱到苏绣，带您了解不同面料的特点与适用场合。选对面料，让旗袍更显气质。',
    images: ['https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop'],
    author: {
      userId: 'u_003',
      nickname: '东方美学',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    topic: 'culture',
    likeCount: 256,
    commentCount: 45,
    publishTime: '2026-03-28 14:30:00',
    liked: true,
    collected: false
  },
  {
    postId: 'post_003',
    title: '春日穿搭分享',
    content: '分享如何将传统旗袍与现代配饰搭配，打造独特的个人风格。这套墨绿色旗袍搭配珍珠耳环，简约而不失优雅。',
    images: ['https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop'],
    author: {
      userId: 'u_004',
      nickname: '璞韵生活',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop'
    },
    topic: 'outfit',
    likeCount: 89,
    commentCount: 18,
    publishTime: '2026-03-25 09:00:00',
    liked: false,
    collected: true
  },
  {
    postId: 'post_004',
    title: '婚礼旗袍选择',
    content: '为自己的婚礼选择了这件红色刺绣旗袍，传统与现代的完美结合，感谢雅集璞韵的匠心定制。',
    images: ['https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=400&fit=crop'],
    author: {
      userId: 'u_005',
      nickname: '幸福新娘',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop'
    },
    topic: 'event',
    likeCount: 342,
    commentCount: 67,
    publishTime: '2026-03-20 16:00:00',
    liked: true,
    collected: true
  }
]

// Mock 活动数据
export const mockActivities: Activity[] = [
  {
    activityId: 'act_001',
    title: '春日旗袍雅集',
    status: 'ongoing',
    cover: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&h=400&fit=crop',
    startTime: '2026-04-20 14:00:00',
    city: '上海',
    quota: 30,
    signedCount: 18,
    canApply: true,
    description: '与志同道合的旗袍爱好者相聚，共赏春日美景，体验东方美学。'
  },
  {
    activityId: 'act_002',
    title: '苏绣工艺体验工坊',
    status: 'upcoming',
    cover: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=600&h=400&fit=crop',
    startTime: '2026-05-10 10:00:00',
    city: '苏州',
    quota: 20,
    signedCount: 8,
    canApply: true,
    description: '亲手体验非遗苏绣工艺，感受指尖上的东方艺术。'
  },
  {
    activityId: 'act_003',
    title: '旗袍走秀晚会',
    status: 'ended',
    cover: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop',
    startTime: '2026-03-15 19:00:00',
    city: '北京',
    quota: 50,
    signedCount: 50,
    canApply: false,
    description: '精彩回顾：一场展现东方韵味的视觉盛宴。'
  }
]

// Mock 首页配置
export const mockHomeConfig: HomeConfig = {
  banner: {
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200&h=600&fit=crop',
    headline: '高端旗袍与东方礼服定制',
    subHeadline: '传承东方美学，匠心定制专属于您的优雅'
  },
  quickEntries: [
    { icon: 'female', label: '女士成衣', path: '/product/list', params: { gender: 'female', categoryType: 'ready_to_wear' } },
    { icon: 'male', label: '男士成衣', path: '/product/list', params: { gender: 'male', categoryType: 'ready_to_wear' } },
    { icon: 'about', label: '关于我们', path: '/about', params: {} },
    { icon: 'gift', label: '送她/他', path: '/gift/intro' },
  ],
  hotPosts: mockPosts,
  recommendProducts: mockProducts.slice(0, 4),
  activities: mockActivities.filter(a => a.status !== 'ended')
}

// Mock 购物车数据
export const mockCartItems: CartItem[] = [
  {
    cartItemId: 'cart_001',
    product: mockProducts[0],
    sku: {
      skuId: 'sku_001',
      size: 'M',
      color: '墨绿',
      stock: 12,
      price: 3999
    },
    quantity: 1,
    selected: true,
    isValid: true
  },
  {
    cartItemId: 'cart_002',
    product: mockProducts[4],
    sku: {
      skuId: 'sku_002',
      size: '均码',
      color: '米白',
      stock: 8,
      price: 899
    },
    quantity: 2,
    selected: true,
    isValid: true
  }
]

// Mock 订单数据
export const mockOrders: Order[] = [
  // 订单1：待提交尺寸
  {
    orderId: 'o_001',
    orderNo: 'YJPY202603310001',
    orderType: 'semi_custom',
    status: 'pending_measure',
    productInfo: mockProducts[0],
    amount: {
      productAmount: 5999,
      shippingFee: 0,
      discountAmount: 300,
      payAmount: 5699
    },
    measureStatus: 'pending',
    createdAt: '2026-03-31 18:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '尺寸确认', nodeStatus: 'pending', description: '等待提交尺寸信息' },
      { nodeName: '制版', nodeStatus: 'pending' },
      { nodeName: '胚衣制作', nodeStatus: 'pending' },
      { nodeName: '修改版型', nodeStatus: 'pending' },
      { nodeName: '面料质检与预缩', nodeStatus: 'pending' },
      { nodeName: '手工工艺', nodeStatus: 'pending' },
      { nodeName: '成衣制作', nodeStatus: 'pending' },
      { nodeName: '后道手工', nodeStatus: 'pending' },
      { nodeName: '质检', nodeStatus: 'pending' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ],
    customDetails: [
      {
        category: '版型选择',
        items: [
          { label: '领型', value: '立领' },
          { label: '袖型', value: '中袖' },
          { label: '下摆', value: '直摆' },
          { label: '开衩', value: '后开衩' },
          { label: '衣长', value: '及膝款' }
        ]
      },
      {
        category: '面料选择',
        items: [
          { label: '面料', value: '真丝香云纱', priceDiff: 800 },
          { label: '颜色', value: '墨绿色' }
        ]
      },
      {
        category: '工艺选择',
        items: [
          { label: '刺绣', value: '梅花绣样', priceDiff: 500 },
          { label: '盘扣', value: '一字扣' }
        ]
      }
    ]
  },
  // 订单2：制作中 - 正在制版阶段（刚开始）
  {
    orderId: 'o_002',
    orderNo: 'YJPY202603250002',
    orderType: 'semi_custom',
    status: 'in_production',
    productInfo: mockProducts[1],
    amount: {
      productAmount: 4599,
      shippingFee: 0,
      discountAmount: 200,
      payAmount: 4399
    },
    measureStatus: 'approved',
    createdAt: '2026-03-25 10:30:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '尺寸确认', nodeStatus: 'completed', completedAt: '2026-03-26 14:00:00', description: '尺寸数据已确认' },
      { nodeName: '制版', nodeStatus: 'in_progress', description: '正在制作专属版型' },
      { nodeName: '面料质检与预缩', nodeStatus: 'pending' },
      { nodeName: '手工工艺', nodeStatus: 'pending' },
      { nodeName: '成衣制作', nodeStatus: 'pending' },
      { nodeName: '后道手工', nodeStatus: 'pending' },
      { nodeName: '质检', nodeStatus: 'pending' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ],
    customDetails: [
      {
        category: '版型选择',
        items: [
          { label: '领型', value: '水滴领' },
          { label: '袖型', value: '短袖' },
          { label: '下摆', value: 'A字摆' },
          { label: '开衩', value: '侧开衩' },
          { label: '衣长', value: '过膝款' }
        ]
      },
      {
        category: '面料选择',
        items: [
          { label: '面料', value: '杭罗', priceDiff: 400 },
          { label: '颜色', value: '藕粉色' }
        ]
      }
    ]
  },
  // 订单3：制作中 - 胚衣制作阶段（高价订单含胚衣）
  {
    orderId: 'o_003',
    orderNo: 'YJPY202603200003',
    orderType: 'full_custom',
    status: 'in_production',
    productInfo: mockProducts[2],
    amount: {
      productAmount: 8999,
      shippingFee: 0,
      discountAmount: 500,
      payAmount: 8499
    },
    measureStatus: 'approved',
    createdAt: '2026-03-20 09:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '尺寸确认', nodeStatus: 'completed', completedAt: '2026-03-21 10:00:00', description: '尺寸数据已确认' },
      { nodeName: '制版', nodeStatus: 'completed', completedAt: '2026-03-23 16:00:00', description: '版型制作完成' },
      { nodeName: '胚衣制作', nodeStatus: 'in_progress', description: '正在制作试穿样衣' },
      { nodeName: '修改版型', nodeStatus: 'pending' },
      { nodeName: '面料质检与预缩', nodeStatus: 'pending' },
      { nodeName: '手工工艺', nodeStatus: 'pending' },
      { nodeName: '成衣制作', nodeStatus: 'pending' },
      { nodeName: '后道手工', nodeStatus: 'pending' },
      { nodeName: '质检', nodeStatus: 'pending' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ],
    customDetails: [
      {
        category: '版型选择',
        items: [
          { label: '领型', value: '旗袍领' },
          { label: '袖型', value: '长袖' },
          { label: '下摆', value: '鱼尾摆', priceDiff: 300 },
          { label: '开衩', value: '双侧开衩' },
          { label: '衣长', value: '长款礼服' }
        ]
      },
      {
        category: '面料选择',
        items: [
          { label: '面料', value: '苏绣缎面', priceDiff: 1500 },
          { label: '颜色', value: '正红色' },
          { label: '里衬', value: '真丝里衬', priceDiff: 400 }
        ]
      },
      {
        category: '工艺选择',
        items: [
          { label: '刺绣', value: '凤凰牡丹大面积刺绣', priceDiff: 2000 },
          { label: '盘扣', value: '花扣', priceDiff: 200 },
          { label: '滚边', value: '金丝滚边', priceDiff: 300 }
        ]
      }
    ]
  },
  // 订单4：制作中 - 手工工艺阶段
  {
    orderId: 'o_004',
    orderNo: 'YJPY202603100004',
    orderType: 'semi_custom',
    status: 'in_production',
    productInfo: mockProducts[0],
    amount: {
      productAmount: 6299,
      shippingFee: 0,
      discountAmount: 300,
      payAmount: 5999
    },
    measureStatus: 'approved',
    createdAt: '2026-03-10 14:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '尺寸确认', nodeStatus: 'completed', completedAt: '2026-03-11 09:00:00', description: '尺寸数据已确认' },
      { nodeName: '制版', nodeStatus: 'completed', completedAt: '2026-03-13 15:00:00', description: '版型制作完成' },
      { nodeName: '胚衣制作', nodeStatus: 'completed', completedAt: '2026-03-16 11:00:00', description: '样衣制作完成' },
      { nodeName: '修改版型', nodeStatus: 'completed', completedAt: '2026-03-18 14:00:00', description: '版型调整完成' },
      { nodeName: '面料质检与预缩', nodeStatus: 'completed', completedAt: '2026-03-20 10:00:00', description: '面料处理完成' },
      { nodeName: '手工工艺', nodeStatus: 'in_progress', description: '正在进行刺绣工艺' },
      { nodeName: '成衣制作', nodeStatus: 'pending' },
      { nodeName: '后道手工', nodeStatus: 'pending' },
      { nodeName: '质检', nodeStatus: 'pending' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ],
    customDetails: [
      {
        category: '版型选择',
        items: [
          { label: '领型', value: '立领' },
          { label: '袖型', value: '七分袖' },
          { label: '下摆', value: '直摆' },
          { label: '开衩', value: '后开衩' },
          { label: '衣长', value: '及膝款' }
        ]
      },
      {
        category: '面料选择',
        items: [
          { label: '面料', value: '宋锦', priceDiff: 600 },
          { label: '颜色', value: '宝蓝色' }
        ]
      },
      {
        category: '工艺选择',
        items: [
          { label: '刺绣', value: '兰花绣样', priceDiff: 800 },
          { label: '盘扣', value: '琵琶扣', priceDiff: 100 }
        ]
      }
    ]
  },
  // 订单5：制作中 - 质检阶段（即将完成）
  {
    orderId: 'o_005',
    orderNo: 'YJPY202602280005',
    orderType: 'semi_custom',
    status: 'in_production',
    productInfo: mockProducts[1],
    amount: {
      productAmount: 4999,
      shippingFee: 0,
      discountAmount: 200,
      payAmount: 4799
    },
    measureStatus: 'approved',
    createdAt: '2026-02-28 11:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '尺寸确认', nodeStatus: 'completed', completedAt: '2026-03-01 10:00:00', description: '尺寸数据已确认' },
      { nodeName: '制版', nodeStatus: 'completed', completedAt: '2026-03-03 14:00:00', description: '版型制作完成' },
      { nodeName: '面料质检与预缩', nodeStatus: 'completed', completedAt: '2026-03-05 09:00:00', description: '面料处理完成' },
      { nodeName: '手工工艺', nodeStatus: 'completed', completedAt: '2026-03-12 16:00:00', description: '手工工艺完成' },
      { nodeName: '成衣制作', nodeStatus: 'completed', completedAt: '2026-03-18 11:00:00', description: '成衣缝制完成' },
      { nodeName: '后道手工', nodeStatus: 'completed', completedAt: '2026-03-22 15:00:00', description: '细节处理完成' },
      { nodeName: '质检', nodeStatus: 'in_progress', description: '正在进行全面质量检测' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ],
    customDetails: [
      {
        category: '版型选择',
        items: [
          { label: '领型', value: '小方领' },
          { label: '袖型', value: '无袖' },
          { label: '下摆', value: '直摆' },
          { label: '开衩', value: '无开衩' },
          { label: '衣长', value: '短款' }
        ]
      },
      {
        category: '面料选择',
        items: [
          { label: '面料', value: '桑蚕丝' },
          { label: '颜色', value: '香槟色' }
        ]
      }
    ]
  },
  // 订单6：已发货
  {
    orderId: 'o_006',
    orderNo: 'YJPY202602150006',
    orderType: 'ready_to_wear',
    status: 'shipped',
    productInfo: mockProducts[3],
    amount: {
      productAmount: 3599,
      shippingFee: 0,
      discountAmount: 100,
      payAmount: 3499
    },
    measureStatus: 'approved',
    createdAt: '2026-02-15 16:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '成衣制作', nodeStatus: 'completed', completedAt: '2026-02-16 10:00:00', description: '成衣制作完成' },
      { nodeName: '质检', nodeStatus: 'completed', completedAt: '2026-02-17 09:00:00', description: '质量检验通过' },
      { nodeName: '打包发货', nodeStatus: 'completed', completedAt: '2026-02-17 14:00:00', description: '顺丰快递：SF1234567890' }
    ]
  },
  // 订单7：成衣制作中
  {
    orderId: 'o_007',
    orderNo: 'YJPY202604010007',
    orderType: 'ready_to_wear',
    status: 'in_production',
    productInfo: mockProducts[1],
    amount: {
      productAmount: 2999,
      shippingFee: 0,
      discountAmount: 0,
      payAmount: 2999
    },
    createdAt: '2026-04-01 10:00:00',
    addressInfo: {
      addressId: 'addr_001',
      name: '张女士',
      mobile: '13888888888',
      province: '上海市',
      city: '上海市',
      district: '静安区',
      detail: '南京西路xxx号xxx室',
      isDefault: true
    },
    progressNodes: [
      { nodeName: '成衣制作', nodeStatus: 'in_progress', description: '正在为您制作成衣，预计3个工作日完成' },
      { nodeName: '质检', nodeStatus: 'pending' },
      { nodeName: '打包发货', nodeStatus: 'pending' }
    ]
  }
]

// Mock 定制选项
export const mockCustomOptions: CustomOption[] = [
  {
    key: 'collarType',
    label: '领型',
    required: true,
    options: [
      { value: 'stand', label: '立领' },
      { value: 'mandarin', label: '旗袍领' },
      { value: 'v_neck', label: 'V领' },
      { value: 'round', label: '圆领' }
    ]
  },
  {
    key: 'sleeveType',
    label: '袖型',
    required: true,
    options: [
      { value: 'sleeveless', label: '无袖' },
      { value: 'short', label: '短袖' },
      { value: 'mid', label: '中袖' },
      { value: 'long', label: '长袖' }
    ]
  },
  {
    key: 'hemLine',
    label: '下摆',
    required: true,
    options: [
      { value: 'straight', label: '直摆' },
      { value: 'fishtail', label: '鱼尾' },
      { value: 'a_line', label: 'A字摆' }
    ]
  },
  {
    key: 'length',
    label: '衣长',
    required: true,
    options: [
      { value: 'above_knee', label: '膝上' },
      { value: 'knee', label: '及膝' },
      { value: 'below_knee', label: '膝下' },
      { value: 'ankle', label: '及踝' }
    ]
  },
  {
    key: 'fabricType',
    label: '面料',
    required: true,
    options: [
      { value: 'silk', label: '真丝', priceDiff: 500 },
      { value: 'brocade', label: '织锦缎', priceDiff: 800 },
      { value: 'embroidered', label: '刺绣面料', priceDiff: 1500 },
      { value: 'cotton', label: '棉麻', priceDiff: 0 }
    ]
  }
]

// 订单状态映射
export const orderStatusMap: Record<string, { label: string; color: string }> = {
  pending_pay: { label: '待付款', color: 'text-orange-500' },
  pending_claim: { label: '待领取', color: 'text-blue-500' },
  pending_measure: { label: '待提交尺寸', color: 'text-amber-500' },
  measure_reviewing: { label: '尺寸审核中', color: 'text-blue-500' },
  in_production: { label: '制作中', color: 'text-primary' },
  pending_ship: { label: '待发货', color: 'text-blue-500' },
  shipped: { label: '已发货', color: 'text-green-500' },
  completed: { label: '已完成', color: 'text-muted-foreground' },
  closed: { label: '已关闭', color: 'text-muted-foreground' },
  after_sale: { label: '售后中', color: 'text-red-500' }
}

// 定制订单制作流程（9个阶段）
export const customProductionStages = [
  { key: 'size_confirm', name: '尺寸确认', description: '确认您的身体尺寸数据' },
  { key: 'pattern_making', name: '制版', description: '根据尺寸制作专属版型' },
  { key: 'toile_making', name: '胚衣制作', description: '制作试穿样衣（5000元以上订单）', minAmount: 5000 },
  { key: 'pattern_adjust', name: '修改版型', description: '根据试穿反馈调整版型' },
  { key: 'fabric_prep', name: '面料质检与预缩', description: '面料质量检测及预缩处理' },
  { key: 'handcraft', name: '手工工艺', description: '刺绣、盘扣等手工工艺制作' },
  { key: 'garment_making', name: '成衣制作', description: '整体成衣缝制' },
  { key: 'finishing', name: '后道手工', description: '细节处理及整烫' },
  { key: 'quality_check', name: '质检', description: '全面质量检测' },
  { key: 'shipping', name: '打包发货', description: '精美包装及物流配送' }
]
