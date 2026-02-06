/**
 * @file team-switcher.tsx
 * @description 团队切换器组件
 *
 * 这个模块提供了侧边栏顶部的团队切换功能。
 * 用于多租户应用或需要切换不同项目的场景。
 *
 * 功能特点：
 * - 显示当前选中的团队
 * - 列出所有可用团队
 * - 支持键盘快捷键选择（⌘1, ⌘2...）
 * - 添加新团队选项
 * - 响应式定位
 */

import * as React from 'react'
import { ChevronsUpDown, Plus } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'

/**
 * TeamSwitcher 组件属性类型
 */
type TeamSwitcherProps = {
  teams: {
    name: string
    logo: React.ElementType
    plan: string
  }[]
}

/**
 * TeamSwitcher 团队切换器组件
 *
 * 渲染侧边栏顶部的团队切换下拉菜单：
 * 1. 当前选中团队显示（Logo、名称、计划）
 * 2. 团队列表（可点击切换）
 * 3. 快捷键提示
 * 4. 添加新团队选项
 *
 * 响应式行为：
 * - 移动端：下拉菜单从底部弹出
 * - 桌面端：下拉菜单从右侧弹出
 *
 * @param props - 组件属性
 * @returns {JSX.Element} TeamSwitcher 组件
 */
export function TeamSwitcher({ teams }: TeamSwitcherProps) {
  // 获取侧边栏状态
  const { isMobile } = useSidebar()
  // 当前选中的团队
  const [activeTeam, setActiveTeam] = React.useState(teams[0])

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* 触发器按钮 */}
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              size='lg'
              className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
            >
              {/* 当前团队 Logo */}
              <div className='flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground'>
                <activeTeam.logo className='size-4' />
              </div>
              {/* 当前团队信息 */}
              <div className='grid flex-1 text-start text-sm leading-tight'>
                <span className='truncate font-semibold'>
                  {activeTeam.name}
                </span>
                <span className='truncate text-xs'>{activeTeam.plan}</span>
              </div>
              {/* 展开箭头 */}
              <ChevronsUpDown className='ms-auto' />
            </SidebarMenuButton>
          </DropdownMenuTrigger>

          {/* 下拉菜单内容 */}
          <DropdownMenuContent
            className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
            align='start'
            side={isMobile ? 'bottom' : 'right'}
            sideOffset={4}
          >
            {/* 分组标题 */}
            <DropdownMenuLabel className='text-xs text-muted-foreground'>
              Teams
            </DropdownMenuLabel>

            {/* 团队列表 */}
            {teams.map((team, index) => (
              <DropdownMenuItem
                key={team.name}
                onClick={() => setActiveTeam(team)}
                className='gap-2 p-2'
              >
                {/* 团队 Logo */}
                <div className='flex size-6 items-center justify-center rounded-sm border'>
                  <team.logo className='size-4 shrink-0' />
                </div>
                {/* 团队名称 */}
                {team.name}
                {/* 快捷键提示 */}
                <DropdownMenuShortcut>⌘{index + 1}</DropdownMenuShortcut>
              </DropdownMenuItem>
            ))}

            <DropdownMenuSeparator />

            {/* 添加新团队选项 */}
            <DropdownMenuItem className='gap-2 p-2'>
              <div className='flex size-6 items-center justify-center rounded-md border bg-background'>
                <Plus className='size-4' />
              </div>
              <div className='font-medium text-muted-foreground'>Add team</div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
