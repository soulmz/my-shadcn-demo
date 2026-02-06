/**
 * @file direction-provider.tsx
 * @description 文本方向（RTL/LTR）管理 Provider
 *
 * 这个模块负责管理应用的文本方向设置，支持：
 * 1. LTR (Left-to-Right) - 从左到右的阅读方向（默认）
 * 2. RTL (Right-to-Left) - 从右到左的阅读方向（如阿拉伯语、希伯来语）
 *
 * 功能特性：
 * - 通过 Context 提供当前方向状态
 * - 自动应用到 document.documentElement 的 dir 属性
 * - 方向设置持久化到 Cookie
 * - 集成 Radix UI 的 DirectionProvider 实现组件库的 RTL 支持
 */

import { createContext, useContext, useEffect, useState } from 'react'
import { DirectionProvider as RdxDirProvider } from '@radix-ui/react-direction'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

// ============================================================================
// 类型定义
// ============================================================================

/**
 * 文本方向类型
 * - ltr: 从左到右（Left-to-Right）
 * - rtl: 从右到左（Right-to-Left）
 */
export type Direction = 'ltr' | 'rtl'

// ============================================================================
// Cookie 配置常量
// ============================================================================

// 默认方向：从左到右
const DEFAULT_DIRECTION: Direction = 'ltr'

// 方向设置的 Cookie 键名
const DIRECTION_COOKIE_NAME = 'dir'

// Cookie 过期时间：1 年（60 秒 * 60 分钟 * 24 小时 * 365 天）
const DIRECTION_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

// ============================================================================
// Context 类型定义
// ============================================================================

/**
 * 方向 Context 的类型定义
 */
type DirectionContextType = {
  /** 默认方向（常量） */
  defaultDir: Direction

  /** 当前方向（响应式状态） */
  dir: Direction

  /** 设置方向（会同步更新 Cookie） */
  setDir: (dir: Direction) => void

  /** 重置方向到默认值 */
  resetDir: () => void
}

// ============================================================================
// Context 创建
// ============================================================================

/**
 * 方向 Context 实例
 */
const DirectionContext = createContext<DirectionContextType | null>(null)

// ============================================================================
// DirectionProvider 组件
// ============================================================================

/**
 * 方向管理 Provider 组件
 *
 * 功能：
 * 1. 提供当前文本方向状态
 * 2. 将方向设置应用到 DOM 根元素
 * 3. 管理方向设置的持久化
 * 4. 集成 Radix UI 组件库的 RTL 支持
 *
 * 使用方式：
 * ```tsx
 * <DirectionProvider>
 *   <App />
 * </DirectionProvider>
 * ```
 */
export function DirectionProvider({ children }: { children: React.ReactNode }) {
  // -------------------- 状态初始化 --------------------

  /**
   * 方向状态
   * 初始化时从 Cookie 读取保存的值，如果不存在则使用默认值
   */
  const [dir, _setDir] = useState<Direction>(
    () => (getCookie(DIRECTION_COOKIE_NAME) as Direction) || DEFAULT_DIRECTION
  )

  // -------------------- 副作用：应用到 DOM --------------------

  /**
   * 当方向状态变化时，自动更新 HTML 根元素的 dir 属性
   * 这个属性会影响 CSS 的书写模式（writing-mode）和文本对齐
   */
  useEffect(() => {
    const htmlElement = document.documentElement
    htmlElement.setAttribute('dir', dir)
  }, [dir])

  // -------------------- 状态操作方法 --------------------

  /**
   * 设置方向
   * 1. 更新 React 状态
   * 2. 同步保存到 Cookie 实现持久化
   *
   * @param dir - 新的方向值（'ltr' 或 'rtl'）
   */
  const setDir = (dir: Direction) => {
    _setDir(dir)
    setCookie(DIRECTION_COOKIE_NAME, dir, DIRECTION_COOKIE_MAX_AGE)
  }

  /**
   * 重置方向到默认值（LTR）
   * 同时清除保存的 Cookie
   */
  const resetDir = () => {
    _setDir(DEFAULT_DIRECTION)
    removeCookie(DIRECTION_COOKIE_NAME)
  }

  // -------------------- 渲染 Provider --------------------

  return (
    <DirectionContext
      value={{
        defaultDir: DEFAULT_DIRECTION,
        dir,
        setDir,
        resetDir,
      }}
    >
      {/* 传递给 Radix UI 的 DirectionProvider，实现组件库的 RTL 支持 */}
      <RdxDirProvider dir={dir}>{children}</RdxDirProvider>
    </DirectionContext>
  )
}

// ============================================================================
// useDirection Hook
// ============================================================================

/**
 * 获取方向 Context 的自定义 Hook
 *
 * 使用规范：
 * 1. 必须在 DirectionProvider 的子组件中使用
 * 2. 返回方向状态和操作方法的对象
 *
 * @returns {DirectionContextType} 方向上下文对象
 * @throws {Error} 如果在 DirectionProvider 外部使用
 *
 * 使用示例：
 * ```tsx
 * function MyComponent() {
 *   const { dir, setDir, resetDir } = useDirection()
 *
 *   return (
 *     <button onClick={() => setDir(dir === 'ltr' ? 'rtl' : 'ltr')}>
 *       切换方向
 *     </button>
 *   )
 * }
 * ```
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useDirection() {
  const context = useContext(DirectionContext)

  if (!context) {
    throw new Error('useDirection must be used within a DirectionProvider')
  }

  return context
}
