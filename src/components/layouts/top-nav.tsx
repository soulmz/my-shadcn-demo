/**
 * @file top-nav.tsx
 * @description 顶部导航栏组件
 *
 * 这个模块提供了响应式的顶部导航栏组件。
 * 在移动端显示为下拉菜单，在桌面端显示为水平导航链接。
 *
 * 功能特点：
 * - 响应式设计：移动端下拉菜单，桌面端水平导航
 * - 支持禁用状态
 * - 当前激活链接高亮显示
 * - 集成 TanStack Router 进行路由导航
 *
 * 响应式断点：
 * - lg (1024px) 以下：下拉菜单模式
 * - lg (1024px) 及以上：水平导航栏模式
 */

import { Link } from '@tanstack/react-router'
import { Menu } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/**
 * TopNav 组件属性类型
 */
type TopNavProps = React.HTMLAttributes<HTMLElement> & {
  /** 导航链接配置数组 */
  links: {
    title: string
    href: string
    isActive: boolean
    disabled?: boolean
  }[]
}

/**
 * TopNav 顶部导航栏组件
 *
 * 渲染响应式导航栏：
 * 1. 移动端（lg 以下）：下拉菜单
 *    - 使用汉堡菜单图标触发
 *    - DropdownMenu 展示导航项
 * 2. 桌面端（lg 及以上）：水平导航
 *    - 直接显示导航链接
 *
 * 样式特点：
 * - 激活状态：使用 primary 主题色
 * - 非激活状态：使用 muted-foreground 颜色
 * - 禁用状态：不可点击
 * - 悬停效果：鼠标悬停显示 primary 颜色
 *
 * @param props - 组件属性
 * @returns {JSX.Element} TopNav 组件
 */
export function TopNav({ className, links, ...props }: TopNavProps) {
  return (
    <>
      {/*
       * ===== 移动端下拉菜单 =====
       * 在大屏幕以下显示（lg:hidden）
       */}
      <div className='lg:hidden'>
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            {/* 汉堡菜单按钮 */}
            <Button size='icon' variant='outline' className='md:size-7'>
              <Menu />
            </Button>
          </DropdownMenuTrigger>
          {/* 下拉菜单内容 - 底部对齐，起始位置对齐 */}
          <DropdownMenuContent side='bottom' align='start'>
            {links.map(({ title, href, isActive, disabled }) => (
              <DropdownMenuItem key={`${title}-${href}`} asChild>
                <Link
                  to={href}
                  // 激活状态样式
                  className={!isActive ? 'text-muted-foreground' : ''}
                  disabled={disabled}
                >
                  {title}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/*
       * ===== 桌面端水平导航 =====
       * 在大屏幕及以上显示（lg:flex）
       */}
      <nav
        className={cn(
          // 隐藏模式、布局方式、间距
          'hidden items-center space-x-4 lg:flex lg:space-x-4 xl:space-x-6',
          className
        )}
        {...props}
      >
        {links.map(({ title, href, isActive, disabled }) => (
          <Link
            key={`${title}-${href}`}
            to={href}
            disabled={disabled}
            className={cn(
              // 基础样式：字号、字体粗细、过渡效果
              'text-sm font-medium transition-colors hover:text-primary',
              // 激活状态使用默认颜色，非激活使用 muted
              isActive ? '' : 'text-muted-foreground'
            )}
          >
            {title}
          </Link>
        ))}
      </nav>
    </>
  )
}
