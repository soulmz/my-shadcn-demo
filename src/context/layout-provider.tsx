/**
 * @file layout-provider.tsx
 * @description 布局状态管理 Provider
 *
 * 这个模块负责管理 Admin 布局的全局状态，包括：
 * 1. 侧边栏的折叠模式 (collapsible)
 * 2. 侧边栏的显示变体 (variant)
 * 3. 布局设置的持久化（通过 Cookie）
 *
 * 使用 React Context API 实现状态共享，使用 useLayout hook 获取状态和方法。
 */

import { createContext, useContext, useState } from 'react'
import { getCookie, setCookie } from '@/lib/cookies'

// ============================================================================
// 类型定义
// ============================================================================

/**
 * 侧边栏折叠模式类型
 * - offcanvas: 侧边栏作为遮罩层抽屉弹出
 * - icon: 侧边栏收缩为图标模式
 * - none: 禁用折叠功能
 */
export type Collapsible = 'offcanvas' | 'icon' | 'none'

/**
 * 侧边栏变体类型
 * - inset: 嵌入式，与页面内容在同一层级
 * - sidebar: 标准侧边栏样式
 * - floating: 浮动侧边栏样式
 */
export type Variant = 'inset' | 'sidebar' | 'floating'

// ============================================================================
// Cookie 配置常量
// ============================================================================

/**
 * 布局状态持久化使用的 Cookie 名称
 * 遵循 sidebar.tsx 中的命名约定
 */

// 折叠模式的 Cookie 键名
const LAYOUT_COLLAPSIBLE_COOKIE_NAME = 'layout_collapsible'

// 变体样式的 Cookie 键名
const LAYOUT_VARIANT_COOKIE_NAME = 'layout_variant'

// Cookie 过期时间：7 天（60 秒 * 60 分钟 * 24 小时 * 7 天）
const LAYOUT_COOKIE_MAX_AGE = 60 * 60 * 24 * 7

// ============================================================================
// 默认配置值
// ============================================================================

// 默认侧边栏变体为嵌入式
const DEFAULT_VARIANT: Variant = 'inset'

// 默认折叠模式为图标模式
const DEFAULT_COLLAPSIBLE: Collapsible = 'icon'

// ============================================================================
// Context 类型定义
// ============================================================================

/**
 * 布局 Context 的类型定义
 * 包含所有布局相关的状态值和操作方法
 */
type LayoutContextType = {
  /**
   * 重置布局到默认值
   */
  resetLayout: () => void

  // -------------------- 折叠模式相关 --------------------

  /** 默认折叠模式（常量） */
  defaultCollapsible: Collapsible

  /** 当前折叠模式（响应式状态） */
  collapsible: Collapsible

  /** 设置折叠模式（会同步更新 Cookie） */
  setCollapsible: (collapsible: Collapsible) => void

  // -------------------- 变体样式相关 --------------------

  /** 默认变体样式（常量） */
  defaultVariant: Variant

  /** 当前变体样式（响应式状态） */
  variant: Variant

  /** 设置变体样式（会同步更新 Cookie） */
  setVariant: (variant: Variant) => void
}

// ============================================================================
// Context 创建
// ============================================================================

/**
 * 布局 Context 实例
 * 初始值为 null，在 LayoutProvider 中提供具体值
 */
const LayoutContext = createContext<LayoutContextType | null>(null)

// ============================================================================
// Provider Props 类型
// ============================================================================

/**
 * LayoutProvider 组件的属性类型
 */
type LayoutProviderProps = {
  /** 子组件（需要访问布局状态的组件树） */
  children: React.ReactNode
}

// ============================================================================
// LayoutProvider 组件
// ============================================================================

/**
 * 布局状态 Provider 组件
 *
 * 功能：
 * 1. 提供布局状态（collapsible、variant）
 * 2. 管理状态的持久化（Cookie）
 * 3. 暴露状态操作方法
 *
 * 使用方式：
 * ```tsx
 * <LayoutProvider>
 *   <App />
 * </LayoutProvider>
 * ```
 *
 * 在子组件中通过 useLayout hook 获取状态：
 * ```tsx
 * const { collapsible, variant, setCollapsible } = useLayout()
 * ```
 */
export function LayoutProvider({ children }: LayoutProviderProps) {
  // -------------------- 状态初始化 --------------------

  /**
   * 折叠模式状态
   * 初始化时从 Cookie 读取保存的值，如果不存在则使用默认值
   * 使用函数式初始化只在组件首次渲染时读取 Cookie
   */
  const [collapsible, _setCollapsible] = useState<Collapsible>(() => {
    const saved = getCookie(LAYOUT_COLLAPSIBLE_COOKIE_NAME)
    return (saved as Collapsible) || DEFAULT_COLLAPSIBLE
  })

  /**
   * 变体样式状态
   * 初始化时从 Cookie 读取保存的值，如果不存在则使用默认值
   */
  const [variant, _setVariant] = useState<Variant>(() => {
    const saved = getCookie(LAYOUT_VARIANT_COOKIE_NAME)
    return (saved as Variant) || DEFAULT_VARIANT
  })

  // -------------------- 状态操作方法 --------------------

  /**
   * 设置折叠模式
   * 1. 更新 React 状态
   * 2. 同步保存到 Cookie 实现持久化
   *
   * @param newCollapsible - 新的折叠模式值
   */
  const setCollapsible = (newCollapsible: Collapsible) => {
    _setCollapsible(newCollapsible)
    setCookie(
        LAYOUT_COLLAPSIBLE_COOKIE_NAME,
        newCollapsible,
        LAYOUT_COOKIE_MAX_AGE
    )
  }

  /**
   * 设置变体样式
   * 1. 更新 React 状态
   * 2. 同步保存到 Cookie 实现持久化
   *
   * @param newVariant - 新的变体样式值
   */
  const setVariant = (newVariant: Variant) => {
    _setVariant(newVariant)
    setCookie(LAYOUT_VARIANT_COOKIE_NAME, newVariant, LAYOUT_COOKIE_MAX_AGE)
  }

  /**
   * 重置布局到默认值
   * 将折叠模式和变体样式都恢复为初始配置
   */
  const resetLayout = () => {
    setCollapsible(DEFAULT_COLLAPSIBLE)
    setVariant(DEFAULT_VARIANT)
  }

  // -------------------- Context 值构建 --------------------

  /**
   * 构建 Context 值对象
   * 包含所有状态和方法的引用，供子组件使用
   */
  const contextValue: LayoutContextType = {
    // 方法
    resetLayout,

    // 折叠模式
    defaultCollapsible: DEFAULT_COLLAPSIBLE,
    collapsible,
    setCollapsible,

    // 变体样式
    defaultVariant: DEFAULT_VARIANT,
    variant,
    setVariant,
  }

  // -------------------- 渲染 Provider --------------------

  return <LayoutContext value={contextValue}>{children}</LayoutContext>
}

// ============================================================================
// useLayout Hook
// ============================================================================

/**
 * 获取布局 Context 的自定义 Hook
 *
 * 使用规范：
 * 1. 必须在 LayoutProvider 的子组件中使用
 * 2. 返回布局状态和操作方法的对象
 *
 * @returns {LayoutContextType} 布局上下文对象
 * @throws {Error} 如果在 LayoutProvider 外部使用
 *
 * 使用示例：
 * ```tsx
 * function MyComponent() {
 *   const { collapsible, variant, setCollapsible, resetLayout } = useLayout()
 *
 *   return (
 *     <button onClick={resetLayout}>
 *       重置布局
 *     </button>
 *   )
 * }
 * ```
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useLayout() {
  const context = useContext(LayoutContext)

  if (!context) {
    throw new Error('useLayout must be used within a LayoutProvider')
  }

  return context
}
