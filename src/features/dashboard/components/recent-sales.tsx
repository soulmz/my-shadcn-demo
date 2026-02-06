/**
 * @file recent-sales.tsx
 * @description 最近销售列表组件
 *
 * 这个模块展示最近的销售记录列表，每条记录包含：
 * - 用户头像
 * - 用户名称
 * - 用户邮箱
 * - 购买金额
 *
 * 设计特点：
 * - 使用 Avatar 组件展示用户头像
 * - 支持图片加载失败时显示首字母缩写
 * - 响应式布局，自动换行
 * - 使用 flex-wrap 实现弹性布局
 */

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

/**
 * RecentSales 最近销售列表组件
 *
 * 渲染最近销售记录的垂直列表。
 * 每条记录包含用户头像、信息和购买金额。
 *
 * 数据说明：
 * - AvatarImage: 用户头像图片 URL
 * - AvatarFallback: 头像加载失败时显示的首字母
 * - 邮箱地址：用户联系方式
 * - 金额：本次购买金额（带 + 前缀表示收入）
 *
 * @returns {JSX.Element} 最近销售列表组件
 */
export function RecentSales() {
  return (
    <div className='space-y-8'>
      {/* ===== 销售记录 1 ===== */}
      <div className='flex items-center gap-4'>
        {/* 用户头像 */}
        <Avatar className='h-9 w-9'>
          {/* 图片加载成功时显示 */}
          <AvatarImage src='/avatars/01.png' alt='Avatar' />
          {/* 图片加载失败时显示：取名字首字母 OM */}
          <AvatarFallback>OM</AvatarFallback>
        </Avatar>
        {/* 用户信息和金额 */}
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          {/* 左侧：用户信息 */}
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>Olivia Martin</p>
            <p className='text-sm text-muted-foreground'>
              olivia.martin@email.com
            </p>
          </div>
          {/* 右侧：购买金额 */}
          <div className='font-medium'>+$1,999.00</div>
        </div>
      </div>

      {/* ===== 销售记录 2 ===== */}
      <div className='flex items-center gap-4'>
        <Avatar className='flex h-9 w-9 items-center justify-center space-y-0 border'>
          <AvatarImage src='/avatars/02.png' alt='Avatar' />
          <AvatarFallback>JL</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>Jackson Lee</p>
            <p className='text-sm text-muted-foreground'>
              jackson.lee@email.com
            </p>
          </div>
          <div className='font-medium'>+$39.00</div>
        </div>
      </div>

      {/* ===== 销售记录 3 ===== */}
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/03.png' alt='Avatar' />
          <AvatarFallback>IN</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>Isabella Nguyen</p>
            <p className='text-sm text-muted-foreground'>
              isabella.nguyen@email.com
            </p>
          </div>
          <div className='font-medium'>+$299.00</div>
        </div>
      </div>

      {/* ===== 销售记录 4 ===== */}
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/04.png' alt='Avatar' />
          <AvatarFallback>WK</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>William Kim</p>
            <p className='text-sm text-muted-foreground'>will@email.com</p>
          </div>
          <div className='font-medium'>+$99.00</div>
        </div>
      </div>

      {/* ===== 销售记录 5 ===== */}
      <div className='flex items-center gap-4'>
        <Avatar className='h-9 w-9'>
          <AvatarImage src='/avatars/05.png' alt='Avatar' />
          <AvatarFallback>SD</AvatarFallback>
        </Avatar>
        <div className='flex flex-1 flex-wrap items-center justify-between'>
          <div className='space-y-1'>
            <p className='text-sm leading-none font-medium'>Sofia Davis</p>
            <p className='text-sm text-muted-foreground'>
              sofia.davis@email.com
            </p>
          </div>
          <div className='font-medium'>+$39.00</div>
        </div>
      </div>
    </div>
  )
}
