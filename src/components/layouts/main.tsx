/**
 * @file main.tsx
 * @description 主内容区域容器组件
 *
 * 这个模块提供了页面的主内容区域容器组件。
 * 支持固定/自动布局模式，以及是否限制最大宽度。
 *
 * 功能特点：
 * - 可选的固定定位模式
 * - 可选的不限制最大宽度（fluid 模式）
 * - 响应式容器查询支持
 * - 自动居中限制
 *
 * 布局模式：
 * - fixed 模式：flex 列布局，可伸缩，适合仪表板类页面
 * - auto 模式：普通块级布局
 */

import { cn } from '@/lib/utils'

/**
 * Main 组件属性类型
 */
type MainProps = React.HTMLAttributes<HTMLElement> & {
  /** 是否固定布局模式（flex 列布局） */
  fixed?: boolean
  /** 是否不限制最大宽度 */
  fluid?: boolean
  /** React Ref */
  ref?: React.Ref<HTMLElement>
}

/**
 * Main 主内容区域容器组件
 *
 * 渲染页面的主内容区域，作为页面内容的直接容器。
 *
 * 布局选项：
 * - 固定模式（fixed）：
 *   - 使用 flex 列布局
 *   - 占满剩余空间（grow）
 *   - 超出内容可滚动（overflow-hidden）
 * - 自动模式（默认）：
 *   - 普通块级布局
 *
 * 宽度选项：
 * - 限制宽度（默认）：
 *   - 使用容器查询（@7xl/content）
 *   - 最大宽度 7xl
 *   - 自动水平边距
 * - 不限制宽度（fluid）：
 *   - 占满父容器宽度
 *
 * @param props - 组件属性
 * @returns {JSX.Element} Main 组件
 */
export function Main({ fixed, className, fluid, ...props }: MainProps) {
  return (
    <main
      // data 属性：用于 CSS 选择器和样式判断
      data-layout={fixed ? 'fixed' : 'auto'}
      className={cn(
        // 基础内边距
        'px-4 py-6',

        // 固定布局模式样式
        // 如果是固定布局，使用 flex 列布局并占满空间
        fixed && 'flex grow flex-col overflow-hidden',

        // 非 fluid 模式样式
        // 如果不是 fluid 模式，限制最大宽度
        !fluid &&
          // 使用容器查询实现响应式宽度限制
          '@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl',

        // 用户传入的额外样式
        className
      )}
      {...props}
    />
  )
}
