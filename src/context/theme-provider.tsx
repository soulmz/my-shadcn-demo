/**
 * @file theme-provider.tsx
 * @description 主题（亮色/暗色）管理 Provider
 *
 * 这个模块负责管理应用的视觉主题，支持三种模式：
 * 1. light - 亮色主题
 * 2. dark - 暗色主题
 * 3. system - 跟随系统设置（自动检测系统偏好）
 *
 * 功能特性：
 * - 提供当前主题状态和resolvedTheme（实际应用的主题）
 * - 自动监听系统主题变化（当设置为 system 时）
 * - 将主题应用到 DOM 根元素的 class
 * - 主题设置的持久化存储（Cookie）
 */

import { createContext, useContext, useEffect, useState, useMemo } from 'react'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

// ============================================================================
// 类型定义
// ============================================================================

/**
 * 主题模式类型
 * - light: 亮色主题
 * - dark: 暗色主题
 * - system: 跟随系统设置
 */
type Theme = 'dark' | 'light' | 'system'

/**
 * 已解析的主题类型
 * 从 Theme 类型中排除 'system'，因为实际应用到 DOM 的只能是 'light' 或 'dark'
 */
type ResolvedTheme = Exclude<Theme, 'system'>

// ============================================================================
// Cookie 配置常量
// ============================================================================

// 默认主题：跟随系统设置
const DEFAULT_THEME: Theme = 'system'

// 主题设置的 Cookie 键名
const THEME_COOKIE_NAME = 'vite-ui-theme'

// Cookie 过期时间：1 年（60 秒 * 60 分钟 * 24 小时 * 365 天）
const THEME_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

// ============================================================================
// Provider Props 类型
// ============================================================================

/**
 * ThemeProvider 组件的属性类型
 */
type ThemeProviderProps = {
  /** 子组件 */
  children: React.ReactNode

  /** 默认主题，默认为 'system' */
  defaultTheme?: Theme

  /** Cookie 存储键名，默认为 'vite-ui-theme' */
  storageKey?: string
}

// ============================================================================
// Context 类型定义
// ============================================================================

/**
 * 主题 Context 的类型定义
 */
type ThemeProviderState = {
  /** 默认主题（常量） */
  defaultTheme: Theme

  /** 已解析的实际主题（'light' 或 'dark'，当 theme 为 'system' 时会自动解析） */
  resolvedTheme: ResolvedTheme

  /** 当前主题（'light' | 'dark' | 'system'） */
  theme: Theme

  /** 设置主题（会同步更新 Cookie） */
  setTheme: (theme: Theme) => void

  /** 重置主题到默认值 */
  resetTheme: () => void
}

// ============================================================================
// 初始状态
// ============================================================================

/**
 * Context 的初始状态
 * 用于避免在 Provider 外部使用时报错
 */
const initialState: ThemeProviderState = {
  defaultTheme: DEFAULT_THEME,
  resolvedTheme: 'light',
  theme: DEFAULT_THEME,
  setTheme: () => null,
  resetTheme: () => null,
}

// ============================================================================
// Context 创建
// ============================================================================

/**
 * 主题 Context 实例
 */
const ThemeContext = createContext<ThemeProviderState>(initialState)

// ============================================================================
// ThemeProvider 组件
// ============================================================================

/**
 * 主题管理 Provider 组件
 *
 * 功能：
 * 1. 提供当前主题状态（theme）和已解析主题（resolvedTheme）
 * 2. 当主题为 'system' 时，自动检测系统偏好并解析为 'light' 或 'dark'
 * 3. 将主题应用到 DOM 根元素的 class
 * 4. 监听系统主题变化（当设置为 system 时）
 * 5. 管理主题设置的持久化
 *
 * 主题优先级：
 * 1. 用户手动设置的主题（优先）
 * 2. 系统主题设置（当 theme 为 'system' 时）
 *
 * 使用方式：
 * ```tsx
 * <ThemeProvider>
 *   <App />
 * </ThemeProvider>
 * ```
 */
export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  storageKey = THEME_COOKIE_NAME,
  ...props
}: ThemeProviderProps) {
  // -------------------- 状态初始化 --------------------

  /**
   * 主题状态
   * 初始化时从 Cookie 读取保存的值，如果不存在则使用传入的 defaultTheme
   */
  const [theme, _setTheme] = useState<Theme>(
    () => (getCookie(storageKey) as Theme) || defaultTheme
  )

  // -------------------- 计算已解析的主题 --------------------

  /**
   * 已解析的主题
   * 使用 useMemo 缓存计算结果，避免不必要的重复计算
   *
   * 解析逻辑：
   * - 如果 theme 为 'system'，检测系统偏好（prefers-color-scheme）
   * - 如果 theme 为 'light' 或 'dark'，直接返回该值
   */
  // 优化：使用 useMemo 缓存已解析主题的计算结果，减少不必要的重新计算
  const resolvedTheme = useMemo((): ResolvedTheme => {
    if (theme === 'system') {
      // 检测系统是否偏好暗色模式
      return window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
    }
    // theme 为 'light' 或 'dark' 时直接返回
    return theme as ResolvedTheme
  }, [theme])

  // -------------------- 副作用：应用到 DOM 和监听系统变化 --------------------

  /**
   * 处理主题变更的副作用
   *
   * 功能：
   * 1. 将主题应用到 HTML 根元素的 class
   * 2. 监听系统主题偏好的变化
   * 3. 当 theme 为 'system' 时，自动响应系统主题变化
   */
  useEffect(() => {
    // 获取 HTML 根元素和系统暗色模式媒体查询
    const root = window.document.documentElement
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    /**
     * 应用主题到 DOM
     * 1. 移除现有的 'light' 和 'dark' class
     * 2. 添加新的主题 class
     *
     * @param currentResolvedTheme - 已解析的主题（'light' 或 'dark'）
     */
    const applyTheme = (currentResolvedTheme: ResolvedTheme) => {
      // 移除现有的主题 class
      root.classList.remove('light', 'dark')
      // 添加新的主题 class
      root.classList.add(currentResolvedTheme)
    }

    /**
     * 处理系统主题偏好变化
     * 仅当当前主题为 'system' 时才响应变化
     */
    const handleChange = () => {
      if (theme === 'system') {
        // 根据系统当前偏好解析主题
        const systemTheme = mediaQuery.matches ? 'dark' : 'light'
        applyTheme(systemTheme)
      }
    }

    // 立即应用当前已解析的主题
    applyTheme(resolvedTheme)

    // 监听系统主题偏好的变化
    mediaQuery.addEventListener('change', handleChange)

    // 清理函数：组件卸载时移除监听器
    return () => mediaQuery.removeEventListener('change', handleChange)
  }, [theme, resolvedTheme])

  // -------------------- 状态操作方法 --------------------

  /**
   * 设置主题
   * 1. 先保存到 Cookie 实现持久化
   * 2. 然后更新 React 状态
   *
   * @param theme - 新的主题值（'light' | 'dark' | 'system'）
   */
  const setTheme = (theme: Theme) => {
    setCookie(storageKey, theme, THEME_COOKIE_MAX_AGE)
    _setTheme(theme)
  }

  /**
   * 重置主题到默认值（'system'）
   * 1. 清除保存的 Cookie
   * 2. 将状态设置为 DEFAULT_THEME
   */
  const resetTheme = () => {
    removeCookie(storageKey)
    _setTheme(DEFAULT_THEME)
  }

  // -------------------- Context 值构建 --------------------

  /**
   * 构建 Context 值对象
   */
  const contextValue = {
    defaultTheme,
    resolvedTheme,
    resetTheme,
    theme,
    setTheme,
  }

  // -------------------- 渲染 Provider --------------------

  return (
    <ThemeContext value={contextValue} {...props}>
      {children}
    </ThemeContext>
  )
}

// ============================================================================
// useTheme Hook
// ============================================================================

/**
 * 获取主题 Context 的自定义 Hook
 *
 * 使用规范：
 * 1. 必须在 ThemeProvider 的子组件中使用
 * 2. 返回主题状态和操作方法的对象
 *
 * @returns {ThemeProviderState} 主题上下文对象
 * @throws {Error} 如果在 ThemeProvider 外部使用
 *
 * 使用示例：
 * ```tsx
 * function ThemeToggle() {
 *   const { theme, setTheme, resolvedTheme } = useTheme()
 *
 *   return (
 *     <button
 *       onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
 *     >
 *       当前: {resolvedTheme}
 *     </button>
 *   )
 * }
 * ```
 *
 * 主题resolvedTheme vs theme：
 * - theme: 用户选择的主题，可能是 'system'
 * - resolvedTheme: 实际应用的主题，总是 'light' 或 'dark'
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useTheme = () => {
  const context = useContext(ThemeContext)

  if (!context) throw new Error('useTheme must be used within a ThemeProvider')

  return context
}
