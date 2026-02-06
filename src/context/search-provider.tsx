/**
 * @file search-provider.tsx
 * @description 命令菜单/搜索功能 Provider
 *
 * 这个模块负责管理全局命令菜单（Command Menu）的显示状态。
 * 用户可以通过快捷键 Ctrl+K 或 Cmd+K 打开命令菜单进行快速搜索和导航。
 *
 * 功能特性：
 * - 管理命令菜单的打开/关闭状态
 * - 监听键盘快捷键（Cmd+K / Ctrl+K）
 * - 提供全局搜索上下文
 */

import { createContext, useContext, useEffect, useState } from 'react'
import { CommandMenu } from '@/components/command-menu'

// ============================================================================
// Context 类型定义
// ============================================================================

/**
 * 搜索 Context 的类型定义
 */
type SearchContextType = {
  /** 命令菜单是否打开（响应式状态） */
  open: boolean

  /** 设置命令菜单的打开状态 */
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
}

// ============================================================================
// Context 创建
// ============================================================================

/**
 * 搜索 Context 实例
 */
const SearchContext = createContext<SearchContextType | null>(null)

// ============================================================================
// Provider Props 类型
// ============================================================================

/**
 * SearchProvider 组件的属性类型
 */
type SearchProviderProps = {
  /** 子组件 */
  children: React.ReactNode
}

// ============================================================================
// SearchProvider 组件
// ============================================================================

/**
 * 搜索/命令菜单 Provider 组件
 *
 * 功能：
 * 1. 管理命令菜单的显示状态
 * 2. 监听全局键盘快捷键（Cmd+K / Ctrl+K）
 * 3. 将 CommandMenu 组件渲染到全局
 *
 * 快捷键说明：
 * - Mac: Command + K
 * - Windows/Linux: Ctrl + K
 *
 * 使用方式：
 * ```tsx
 * <SearchProvider>
 *   <App />
 * </SearchProvider>
 * ```
 */
export function SearchProvider({ children }: SearchProviderProps) {
  // -------------------- 状态定义 --------------------

  /** 命令菜单的打开状态，默认为关闭 */
  const [open, setOpen] = useState(false)

  // -------------------- 副作用：键盘快捷键监听 --------------------

  /**
   * 监听全局键盘事件，按下 Cmd+K 或 Ctrl+K 时切换命令菜单的显示状态
   *
   * 工作原理：
   * 1. 检测按键是否为 'k'
   * 2. 同时按下 Meta 键（Mac 的 Command）或 Ctrl 键（Windows/Linux）
   * 3. 阻止默认行为（防止浏览器地址栏聚焦等）
   * 4. 切换 open 状态
   */
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      // 检查是否按下了 K 键
      if (e.key === 'k') {
        // 检查是否同时按下了 Meta (Command) 或 Ctrl 键
        if (e.metaKey || e.ctrlKey) {
          // 阻止默认行为
          e.preventDefault()
          // 切换打开状态
          setOpen((open) => !open)
        }
      }
    }

    // 添加键盘事件监听器
    document.addEventListener('keydown', down)

    // 清理函数：组件卸载时移除监听器
    return () => document.removeEventListener('keydown', down)
  }, [])

  // -------------------- 渲染 Provider --------------------

  return (
    <SearchContext value={{ open, setOpen }}>
      {children}
      {/* CommandMenu 组件会被渲染但默认隐藏，按快捷键时显示 */}
      <CommandMenu />
    </SearchContext>
  )
}

// ============================================================================
// useSearch Hook
// ============================================================================

/**
 * 获取搜索 Context 的自定义 Hook
 *
 * 使用规范：
 * 1. 必须在 SearchProvider 的子组件中使用
 * 2. 返回搜索状态和控制方法的对象
 *
 * @returns {SearchContextType} 搜索上下文对象
 * @throws {Error} 如果在 SearchProvider 外部使用
 *
 * 使用示例：
 * ```tsx
 * function SearchButton() {
 *   const { open, setOpen } = useSearch()
 *
 *   return (
 *     <button onClick={() => setOpen(true)}>
 *       打开搜索
 *     </button>
 *   )
 * }
 * ```
 */
// eslint-disable-next-line react-refresh/only-export-components
export const useSearch = () => {
  const searchContext = useContext(SearchContext)

  if (!searchContext) {
    throw new Error('useSearch has to be used within SearchProvider')
  }

  return searchContext
}
