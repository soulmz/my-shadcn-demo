/**
 * @file font-provider.tsx
 * @description 字体管理 Provider
 *
 * 这个模块负责管理应用的字体设置，功能包括：
 * 1. 提供可用字体列表
 * 2. 管理当前选中的字体
 * 3. 将字体应用到 DOM 根元素（通过 CSS class）
 * 4. 字体设置的持久化存储
 */

import { createContext, useContext, useEffect, useState } from 'react'
import { fonts } from '@/config/fonts'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

// ============================================================================
// 类型定义
// ============================================================================

/**
 * 字体类型
 * 从 fonts 配置数组中推断出的联合类型
 * 实际可用字体取决于 @/config/fonts 的配置
 */
type Font = (typeof fonts)[number]

// ============================================================================
// Cookie 配置常量
// ============================================================================

// 字体设置的 Cookie 键名
const FONT_COOKIE_NAME = 'font'

// Cookie 过期时间：1 年（60 秒 * 60 分钟 * 24 小时 * 365 天）
const FONT_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

// ============================================================================
// Context 类型定义
// ============================================================================

/**
 * 字体 Context 的类型定义
 */
type FontContextType = {
  /** 当前选中的字体（响应式状态） */
  font: Font

  /** 设置字体（会同步更新 Cookie） */
  setFont: (font: Font) => void

  /** 重置字体到默认值（fonts 数组的第一个元素） */
  resetFont: () => void
}

// ============================================================================
// Context 创建
// ============================================================================

/**
 * 字体 Context 实例
 */
const FontContext = createContext<FontContextType | null>(null)

// ============================================================================
// FontProvider 组件
// ============================================================================

/**
 * 字体管理 Provider 组件
 *
 * 功能：
 * 1. 提供当前字体状态
 * 2. 将字体设置应用到 DOM 根元素的 class
 * 3. 管理字体设置的持久化
 *
 * 使用方式：
 * ```tsx
 * <FontProvider>
 *   <App />
 * </FontProvider>
 * ```
 */
export function FontProvider({ children }: { children: React.ReactNode }) {
  // -------------------- 状态初始化 --------------------

  /**
   * 字体状态
   * 初始化时从 Cookie 读取保存的值
   * 如果保存的值不在可用字体列表中，则使用第一个字体作为默认值
   */
  const [font, _setFont] = useState<Font>(() => {
    const savedFont = getCookie(FONT_COOKIE_NAME)
    return fonts.includes(savedFont as Font) ? (savedFont as Font) : fonts[0]
  })

  // -------------------- 副作用：应用到 DOM --------------------

  /**
   * 当字体状态变化时，更新 HTML 根元素的字体 class
   * 1. 移除所有以 'font-' 开头的 class
   * 2. 添加新的字体 class（格式为 'font-{fontName}'）
   */
  useEffect(() => {
    const applyFont = (font: string) => {
      const root = document.documentElement

      // 移除现有的字体 class
      root.classList.forEach((cls) => {
        if (cls.startsWith('font-')) root.classList.remove(cls)
      })

      // 添加新的字体 class
      root.classList.add(`font-${font}`)
    }

    applyFont(font)
  }, [font])

  // -------------------- 状态操作方法 --------------------

  /**
   * 设置字体
   * 1. 先保存到 Cookie 实现持久化
   * 2. 然后更新 React 状态
   *
   * @param font - 新的字体值
   */
  const setFont = (font: Font) => {
    setCookie(FONT_COOKIE_NAME, font, FONT_COOKIE_MAX_AGE)
    _setFont(font)
  }

  /**
   * 重置字体到默认值
   * 1. 清除保存的 Cookie
   * 2. 将状态设置为 fonts 数组的第一个元素
   */
  const resetFont = () => {
    removeCookie(FONT_COOKIE_NAME)
    _setFont(fonts[0])
  }

  // -------------------- 渲染 Provider --------------------

  return (
    <FontContext value={{ font, setFont, resetFont }}>{children}</FontContext>
  )
}

// ============================================================================
// useFont Hook
// ============================================================================

/**
 * 获取字体 Context 的自定义 Hook
 *
 * 使用规范：
 * 1. 必须在 FontProvider 的子组件中使用
 * 2. 返回字体状态和操作方法的对象
 *
 * @returns {FontContextType} 字体上下文对象
 * @throws {Error} 如果在 FontProvider 外部使用
 *
 * 使用示例：
 * ```tsx
 * function FontSelector() {
 *   const { font, setFont, resetFont } = useFont()
 *
 *   return (
 *     <select value={font} onChange={(e) => setFont(e.target.value)}>
 *       {fonts.map((f) => (
 *         <option key={f} value={f}>{f}</option>
 *       ))}
 *     </select>
 *   )
 * }
 * ```
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useFont = () => {
  const context = useContext(FontContext)

  if (!context) {
    throw new Error('useFont must be used within a FontProvider')
  }

  return context
}
