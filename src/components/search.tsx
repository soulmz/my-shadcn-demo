/**
 * @file search.tsx
 * @description 搜索按钮组件
 *
 * 这个模块提供了页面顶部的搜索按钮组件。
 * 点击后触发命令菜单（Command Menu）打开。
 *
 * 功能特点：
 * - 显示搜索图标和占位符文字
 * - 显示键盘快捷键提示（⌘K）
 * - 响应式宽度调整
 * - 点击打开命令菜单
 *
 * 响应式宽度：
 * - sm (640px): 宽度 10rem
 * - md: flex-none 允许伸缩
 * - lg (1024px): 宽度 13rem
 * - xl (1280px): 宽度 16rem
 */

import { SearchIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSearch } from '@/context/search-provider'
import { Button } from './ui/button'

/**
 * Search 组件属性类型
 */
type SearchProps = {
  /** 额外的 CSS 类名 */
  className?: string
  /** 输入框类型（未使用，保留接口兼容性） */
  type?: React.HTMLInputTypeAttribute
  /** 占位符文字 */
  placeholder?: string
}

/**
 * Search 搜索按钮组件
 *
 * 渲染一个可点击的搜索按钮：
 * 1. 图标：搜索图标位于左侧
 * 2. 占位符文字
 * 3. 快捷键提示：显示 ⌘K（在桌面端显示）
 *
 * 视觉效果：
 * - 透明背景（bg-muted/25）
 * - 悬停时背景变化
 * - 圆角矩形设计
 *
 * @param props - 组件属性
 * @returns {JSX.Element} Search 组件
 */
export function Search({
  className = '',
  placeholder = 'Search',
}: SearchProps) {
  // 从 SearchContext 获取设置打开状态的方法
  const { setOpen } = useSearch()

  return (
    <Button
      variant='outline'
      className={cn(
        // 基础样式：相对定位、高度、宽度、背景、字体
        'group relative h-8 w-full flex-1 justify-start rounded-md bg-muted/25 text-sm font-normal text-muted-foreground shadow-none hover:bg-accent',
        // 响应式宽度
        'sm:w-40 sm:pe-12 md:flex-none lg:w-52 xl:w-64',
        // 用户传入的额外样式
        className
      )}
      // 点击时打开命令菜单
      onClick={() => setOpen(true)}
    >
      {/* 搜索图标 */}
      <SearchIcon
        aria-hidden='true'
        className='absolute start-1.5 top-1/2 -translate-y-1/2'
        size={16}
      />
      {/* 占位符文字 */}
      <span className='ms-4'>{placeholder}</span>
      {/* 键盘快捷键提示 */}
      <kbd className='pointer-events-none absolute end-[0.3rem] top-[0.3rem] hidden h-5 items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 select-none group-hover:bg-accent sm:flex'>
        <span className='text-xs'>⌘</span>K
      </kbd>
    </Button>
  )
}
