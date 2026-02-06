/**
 * @file profile-dropdown.tsx
 * @description 用户头像下拉菜单组件
 *
 * 这个模块提供了 Header 区域的用户头像下拉菜单。
 * 包含用户信息展示和常用操作链接。
 *
 * 功能特点：
 * - 圆形头像显示
 * - 下拉菜单包含用户信息
 * - 常用操作选项（Profile、Billing、Settings）
 * - 快捷键提示
 * - 退出登录选项
 */

import { Link } from '@tanstack/react-router'
import useDialogState from '@/hooks/use-dialog-state'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SignOutDialog } from '@/components/sign-out-dialog'

/**
 * ProfileDropdown 用户头像下拉菜单组件
 *
 * 渲染 Header 区域的用户头像和下拉菜单：
 * 1. 头像按钮：圆形设计，点击展开菜单
 * 2. 下拉菜单内容：
 *    - 用户信息（姓名、邮箱）
 *    - 操作选项（Profile、Billing、Settings）
 *    - 快捷键提示
 *    - 退出登录
 *
 * 快捷键提示：
 * - Profile: ⇧⌘P
 * - Billing: ⌘B
 * - Settings: ⌘S
 * - Sign out: ⇧⌘Q
 *
 * @returns {JSX.Element} ProfileDropdown 组件
 */
export function ProfileDropdown() {
  // 对话框状态管理
  const [open, setOpen] = useDialogState()

  return (
    <>
      {/* 下拉菜单 */}
      <DropdownMenu modal={false}>
        {/* 触发器：用户头像 */}
        <DropdownMenuTrigger asChild>
          <Button variant='ghost' className='relative h-8 w-8 rounded-full'>
            <Avatar className='h-8 w-8'>
              <AvatarImage src='/avatars/01.png' alt='@shadcn' />
              <AvatarFallback>SN</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>

        {/* 下拉菜单内容 */}
        <DropdownMenuContent className='w-56' align='end' forceMount>
          {/* 用户信息头部 */}
          <DropdownMenuLabel className='font-normal'>
            <div className='flex flex-col gap-1.5'>
              <p className='text-sm leading-none font-medium'>satnaing</p>
              <p className='text-xs leading-none text-muted-foreground'>
                satnaingdev@gmail.com
              </p>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          {/* 操作选项组 */}
          <DropdownMenuGroup>
            <DropdownMenuItem asChild>
              <Link to='/settings'>
                Profile
                <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to='/settings'>
                Billing
                <DropdownMenuShortcut>⌘B</DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link to="/settings">
                Settings
                <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>New Team</DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          {/* 退出登录 */}
          <DropdownMenuItem variant='destructive' onClick={() => setOpen(true)}>
            Sign out
            <DropdownMenuShortcut className='text-current'>
              ⇧⌘Q
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* 退出确认对话框 */}
      <SignOutDialog open={!!open} onOpenChange={setOpen} />
    </>
  )
}
