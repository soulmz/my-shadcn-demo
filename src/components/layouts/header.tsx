/**
 * @file header.tsx
 * @description 页面顶部 Header 组件
 *
 * 这个模块提供了 Admin 管理后台的顶部导航栏组件。
 * 支持固定定位、滚动阴影效果、侧边栏触发器等功能。
 *
 * 功能特点：
 * - 可选的固定定位（sticky）
 * - 滚动时显示阴影效果
 * - 滚动偏移量检测（用于模糊背景效果）
 * - 集成侧边栏触发器（SidebarTrigger）
 * - 集成垂直分隔线
 *
 * 视觉效果：
 * - 固定模式：滚动超过 10px 后显示阴影
 * - 偏移量大于 10 时显示毛玻璃背景效果
 */

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'

/**
 * Header 组件属性类型
 */
type HeaderProps = React.HTMLAttributes<HTMLElement> & {
  /** 是否固定定位 */
  fixed?: boolean
  /** React Ref */
  ref?: React.Ref<HTMLElement>
}

/**
 * Header 页面顶部导航栏组件
 *
 * 渲染页面的顶部导航区域，包含：
 * 1. 侧边栏触发器（折叠/展开侧边栏）
 * 2. 垂直分隔线
 * 3. 子组件插槽（通常放置 TopNav、搜索框等）
 *
 * 样式效果：
 * - 高度固定为 16 (h-16)
 * - z-index 50，保证在内容上方
 * - 固定模式时 sticky 定位
 * - 滚动超过 10px 后显示阴影
 * - 偏移量大于 10 时显示模糊背景
 *
 * @param props - 组件属性
 * @returns {JSX.Element} Header 组件
 */
export function Header({ className, fixed, children, ...props }: HeaderProps) {
  // -------------------- 状态管理 --------------------

  /** 滚动偏移量 - 用于检测滚动位置 */
  const [offset, setOffset] = useState(0)

  // -------------------- 副作用：滚动监听 --------------------

  /**
   * 滚动事件处理函数
   * 监听页面滚动，更新偏移量状态
   */
  useEffect(() => {
    const onScroll = () => {
      // 兼容不同浏览器的滚动位置获取方式
      setOffset(document.body.scrollTop || document.documentElement.scrollTop)
    }

    // 添加滚动事件监听器
    // passive: true 表示不会阻止默认滚动行为
    document.addEventListener('scroll', onScroll, { passive: true })

    // 清理函数：组件卸载时移除事件监听器
    return () => document.removeEventListener('scroll', onScroll)
  }, [])

  // -------------------- 渲染 --------------------

  return (
    // Header 容器
    <header
      className={cn(
        // 基础样式：z-index 50，高度 16
        'z-50 h-16',
        // 固定定位样式
        fixed && 'header-fixed peer/header sticky top-0 w-[inherit]',
        // 滚动阴影效果：偏移量 > 10 时显示阴影
        offset > 10 && fixed ? 'shadow' : 'shadow-none',
        // 用户传入的额外样式
        className
      )}
      {...props}
    >
      {/* Header 内容区域 */}
      <div
        className={cn(
          // 基础样式：相对定位、高度 100%、垂直居中、间距
          'relative flex h-full items-center gap-3 p-4 sm:gap-4',
          // 滚动模糊背景效果：偏移量 > 10 且固定定位时显示
          offset > 10 &&
            fixed &&
            'after:absolute after:inset-0 after:-z-10 after:bg-background/20 after:backdrop-blur-lg'
        )}
      >
        {/* 侧边栏触发器 - 控制侧边栏折叠 */}
        <SidebarTrigger variant='outline' className='max-md:scale-125' />
        {/* 垂直分隔线 */}
        <Separator orientation='vertical' className='h-6' />
        {/* 子组件插槽 */}
        {children}
      </div>
    </header>
  )
}
