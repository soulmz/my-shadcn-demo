/**
 * @file nav-user.tsx
 * @description 侧边栏用户导航组件
 *
 * 这个模块提供了侧边栏底部的用户导航组件。
 * 包含用户头像、姓名、邮箱显示，以及下拉菜单操作。
 *
 * 功能特点：
 * - 显示当前用户信息
 * - 包含多个操作选项（升级 Pro、账户设置、账单、通知、退出）
 * - 响应式定位（移动端底部弹出，桌面端右侧弹出）
 * - 集成退出确认对话框
 */

import { Link } from '@tanstack/react-router'
import {
  BadgeCheck,
  Bell,
  ChevronsUpDown,
  CreditCard,
  LogOut,
  Sparkles,
} from 'lucide-react'
import useDialogState from '@/hooks/use-dialog-state'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from '@/components/ui/sidebar'
import { SignOutDialog } from '@/components/sign-out-dialog'

/**
 * NavUser 组件属性类型
 */
type NavUserProps = {
  user: {
    name: string
    email: string
    avatar: string
  }
}

/**
 * NavUser 侧边栏用户导航组件
 *
 * 渲染侧边栏底部的用户信息区域：
 * 1. 用户头像（点击展开下拉菜单）
 * 2. 用户姓名和邮箱
 * 3. 下拉菜单包含：
 *    - 用户信息头部
 *    - 升级 Pro 选项
 *    - 账户设置
 *    - 账单管理
 *    - 通知设置
 *    - 退出登录
 *
 * 响应式行为：
 * - 移动端：下拉菜单从底部弹出
 * - 桌面端：下拉菜单从右侧弹出
 *
 * @param props - 组件属性
 * @returns {JSX.Element} NavUser 组件
 */
export function NavUser({ user }: NavUserProps) {
  // 获取侧边栏状态
  const { isMobile } = useSidebar()
  // 对话框状态管理
  const [open, setOpen] = useDialogState()

  return (
    <>
      {/* 侧边栏菜单 */}
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            {/* 触发器按钮 */}
            <DropdownMenuTrigger asChild>
              <SidebarMenuButton
                size='lg'
                className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground'
              >
                {/* 用户头像 */}
                <Avatar className='h-8 w-8 rounded-lg'>
                  <AvatarImage src={user.avatar} alt={user.name} />
                  <AvatarFallback className='rounded-lg'>SN</AvatarFallback>
                </Avatar>
                {/* 用户信息 */}
                <div className='grid flex-1 text-start text-sm leading-tight'>
                  <span className='truncate font-semibold'>{user.name}</span>
                  <span className='truncate text-xs'>{user.email}</span>
                </div>
                {/* 展开箭头图标 */}
                <ChevronsUpDown className='ms-auto size-4' />
              </SidebarMenuButton>
            </DropdownMenuTrigger>

            {/* 下拉菜单内容 */}
            <DropdownMenuContent
              className='w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg'
              side={isMobile ? 'bottom' : 'right'}
              align='end'
              sideOffset={4}
            >
              {/* 用户信息头部 */}
              <DropdownMenuLabel className='p-0 font-normal'>
                <div className='flex items-center gap-2 px-1 py-1.5 text-start text-sm'>
                  <Avatar className='h-8 w-8 rounded-lg'>
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback className='rounded-lg'>SN</AvatarFallback>
                  </Avatar>
                  <div className='grid flex-1 text-start text-sm leading-tight'>
                    <span className='truncate font-semibold'>{user.name}</span>
                    <span className='truncate text-xs'>{user.email}</span>
                  </div>
                </div>
              </DropdownMenuLabel>

              <DropdownMenuSeparator />

              {/* 升级 Pro 选项 */}
              <DropdownMenuGroup>
                <DropdownMenuItem>
                  <Sparkles />
                  Upgrade to Pro
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              {/* 设置选项组 */}
              <DropdownMenuGroup>
                <DropdownMenuItem asChild>
                  <Link to='/settings/account'>
                    <BadgeCheck />
                    Account
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to='/settings'>
                    <CreditCard />
                    Billing
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to='/settings/notifications'>
                    <Bell />
                    Notifications
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuGroup>

              <DropdownMenuSeparator />

              {/* 退出登录 */}
              <DropdownMenuItem
                variant='destructive'
                onClick={() => setOpen(true)}
              >
                <LogOut />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>

      {/* 退出确认对话框 */}
      <SignOutDialog open={!!open} onOpenChange={setOpen} />
    </>
  )
}
