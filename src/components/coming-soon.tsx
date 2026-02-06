/**
 * @file coming-soon.tsx
 * @description 即将上线页面组件
 *
 * 这个模块提供了"即将上线"占位页面组件。
 * 用于尚未实现的页面或功能的占位展示。
 *
 * 设计特点：
 * - 望远镜图标象征探索和发现
 * - 大号标题突出显示
 * - 简洁的说明文字
 * - 垂直居中布局
 * - 响应式全屏高度
 */

import { Telescope } from 'lucide-react'

/**
 * ComingSoon 即将上线页面组件
 *
 * 渲染"即将上线"占位页面：
 * 1. 望远镜图标（大尺寸）
 * 2. 主标题 "Coming Soon!"
 * 3. 说明文字
 *
 * 使用场景：
 * - 未实现的路由页面
 * - 开发中的功能占位
 * - 临时展示页面
 *
 * @returns {JSX.Element} ComingSoon 组件
 */
export function ComingSoon() {
  return (
    <div className='h-svh'>
      <div className='m-auto flex h-full w-full flex-col items-center justify-center gap-2'>
        {/* 望远镜图标 */}
        <Telescope size={72} />

        {/* 主标题 */}
        <h1 className='text-4xl leading-tight font-bold'>Coming Soon!</h1>

        {/* 说明文字 */}
        <p className='text-center text-muted-foreground'>
          This page has not been created yet. <br />
          Stay tuned though!
        </p>
      </div>
    </div>
  )
}
