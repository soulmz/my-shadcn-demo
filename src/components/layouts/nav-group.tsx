/**
 * @file nav-group.tsx
 * @description 侧边栏导航分组组件
 *
 * 这个模块提供了侧边栏导航的分组渲染功能。
 * 支持三种导航项类型：
 * 1. 链接项（NavLink）- 直接跳转到指定页面
 * 2. 可折叠项（Collapsible）- 带子菜单的展开/折叠导航
 * 3. 折叠模式下的下拉菜单 - 侧边栏折叠时显示
 *
 * 功能特点：
 * - 自动检测当前激活的导航项
 * - 支持图标和徽章显示
 * - RTL（从右到左）语言支持
 * - 移动端侧边栏关闭处理
 */

import { type ReactNode } from 'react'
import { Link, useLocation } from '@tanstack/react-router'
import { ChevronRight } from 'lucide-react'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { Badge } from '../ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import {
  type NavCollapsible,
  type NavItem,
  type NavLink,
  type NavGroup as NavGroupProps,
} from './types'

// ============================================================================
// NavGroup 组件
// ============================================================================

/**
 * NavGroup 侧边栏导航分组组件
 *
 * 渲染一个导航分组，包含分组标题和多个导航项。
 * 根据侧边栏状态和导航项类型选择不同的渲染方式：
 * 1. 简单链接：直接渲染 SidebarMenuLink
 * 2. 可折叠菜单：渲染 SidebarMenuCollapsible
 * 3. 折叠模式：渲染 SidebarMenuCollapsedDropdown
 *
 * @param props - 组件属性
 * @returns {JSX.Element} NavGroup 组件
 */
export function NavGroup({ title, items }: NavGroupProps) {
  // 获取侧边栏状态和工具函数
  const { state, isMobile } = useSidebar()
  // 获取当前路由路径
  const href = useLocation({ select: (location) => location.href })

  return (
    <SidebarGroup>
      {/* 分组标题 */}
      <SidebarGroupLabel>{title}</SidebarGroupLabel>
      <SidebarMenu>
        {/* 遍历渲染导航项 */}
        {items.map((item) => {
          // 生成唯一 key
          const key = `${item.title}-${item.url}`

          // 判断渲染类型
          if (!item.items) {
            // 简单链接项
            return <SidebarMenuLink key={key} item={item} href={href} />
          }

          if (state === 'collapsed' && !isMobile) {
            // 侧边栏折叠且不在移动端：使用下拉菜单
            return (
              <SidebarMenuCollapsedDropdown key={key} item={item} href={href} />
            )
          }

          // 默认：使用可折叠组件
          return <SidebarMenuCollapsible key={key} item={item} href={href} />
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}

// ============================================================================
// 辅助组件和函数
// ============================================================================

/**
 * NavBadge 徽章组件
 *
 * 渲染导航项的徽章提示，通常用于显示数量或状态。
 *
 * @param props - 组件属性
 * @returns {JSX.Element} Badge 组件
 */
function NavBadge({ children }: { children: ReactNode }) {
  return <Badge className='rounded-full px-1 py-0 text-xs'>{children}</Badge>
}

/**
 * SidebarMenuLink 侧边栏菜单链接组件
 *
 * 渲染简单的导航链接项。
 *
 * @param props - 组件属性
 * @returns {JSX.Element} 菜单项组件
 */
function SidebarMenuLink({ item, href }: { item: NavLink; href: string }) {
  const { setOpenMobile } = useSidebar()

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        asChild
        isActive={checkIsActive(href, item)}
        tooltip={item.title}
      >
        <Link to={item.url} onClick={() => setOpenMobile(false)}>
          {/* 图标 */}
          {item.icon && <item.icon />}
          {/* 标题 */}
          <span>{item.title}</span>
          {/* 徽章 */}
          {item.badge && <NavBadge>{item.badge}</NavBadge>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

/**
 * SidebarMenuCollapsible 可折叠侧边栏菜单组件
 *
 * 渲染带子菜单的可折叠导航项。
 * 包含展开/折叠动画效果。
 *
 * @param props - 组件属性
 * @returns {JSX.Element} 可折叠菜单组件
 */
function SidebarMenuCollapsible({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  const { setOpenMobile } = useSidebar()

  return (
    <Collapsible
      asChild
      defaultOpen={checkIsActive(href, item, true)}
      className='group/collapsible'
    >
      <SidebarMenuItem>
        {/* 可折叠触发器 */}
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.title}>
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            {/* 旋转箭头 - RTL 兼容 */}
            <ChevronRight className='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90 rtl:rotate-180' />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        {/* 可折叠内容 */}
        <CollapsibleContent className='CollapsibleContent'>
          <SidebarMenuSub>
            {item.items.map((subItem) => (
              <SidebarMenuSubItem key={subItem.title}>
                <SidebarMenuSubButton
                  asChild
                  isActive={checkIsActive(href, subItem)}
                >
                  <Link to={subItem.url} onClick={() => setOpenMobile(false)}>
                    {subItem.icon && <subItem.icon />}
                    <span>{subItem.title}</span>
                    {subItem.badge && <NavBadge>{subItem.badge}</NavBadge>}
                  </Link>
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  )
}

/**
 * SidebarMenuCollapsedDropdown 折叠模式下拉菜单组件
 *
 * 当侧边栏处于折叠状态时，将可折叠菜单渲染为下拉菜单。
 *
 * @param props - 组件属性
 * @returns {JSX.Element} 下拉菜单组件
 */
function SidebarMenuCollapsedDropdown({
  item,
  href,
}: {
  item: NavCollapsible
  href: string
}) {
  return (
    <SidebarMenuItem>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <SidebarMenuButton
            tooltip={item.title}
            isActive={checkIsActive(href, item)}
          >
            {item.icon && <item.icon />}
            <span>{item.title}</span>
            {item.badge && <NavBadge>{item.badge}</NavBadge>}
            <ChevronRight className='ms-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90' />
          </SidebarMenuButton>
        </DropdownMenuTrigger>
        {/* 下拉菜单内容 - 右侧弹出 */}
        <DropdownMenuContent side='right' align='start' sideOffset={4}>
          <DropdownMenuLabel>
            {item.title} {item.badge ? `(${item.badge})` : ''}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {item.items.map((sub) => (
            <DropdownMenuItem key={`${sub.title}-${sub.url}`} asChild>
              <Link
                to={sub.url}
                className={checkIsActive(href, sub) ? 'bg-secondary' : ''}
              >
                {sub.icon && <sub.icon />}
                <span className='max-w-52 text-wrap'>{sub.title}</span>
                {sub.badge && (
                  <span className='ms-auto text-xs'>{sub.badge}</span>
                )}
              </Link>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarMenuItem>
  )
}

// ============================================================================
// 工具函数
// ============================================================================

/**
 * 检查导航项是否激活
 *
 * 判断当前路径是否匹配导航项，用于高亮显示激活的导航项。
 *
 * 匹配逻辑：
 * 1. 完全匹配 URL（包括查询参数）
 * 2. 仅路径部分匹配（忽略查询参数）
 * 3. 子菜单中有匹配项
 * 4. 主导航匹配（根据路径第一段）
 *
 * @param href - 当前路径
 * @param item - 导航项
 * @param mainNav - 是否为主导航检查模式
 * @returns {boolean} 是否激活
 */
function checkIsActive(href: string, item: NavItem, mainNav = false) {
  return (
    // 精确匹配（包括查询参数）
    href === item.url ||
    // 路径匹配（忽略查询参数）
    href.split('?')[0] === item.url ||
    // 子菜单中有匹配的项
    !!item?.items?.filter((i) => i.url === href).length ||
    // 主导航模式：根据路径第一段匹配
    (mainNav &&
      href.split('/')[1] !== '' &&
      href.split('/')[1] === item?.url?.split('/')[1])
  )
}
