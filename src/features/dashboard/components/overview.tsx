/**
 * @file overview.tsx
 * @description 年度概览图表组件
 *
 * 这个模块使用 Recharts 库渲染一个年度月度收入柱状图。
 * 展示每个月的总收入数据，帮助用户了解业务的年度趋势。
 *
 * 设计特点：
 * - 使用 Recharts 库的 BarChart 组件
 * - 响应式容器（ResponsiveContainer）自动适应父容器宽度
 * - 包含 X 轴（月份）和 Y 轴（金额）
 * - 自定义坐标轴样式（无刻度线、无轴线）
 * - Y 轴金额格式化（添加 $ 符号）
 * - 数据随机生成（仅用于演示）
 *
 * 依赖库：
 * - recharts: React 图表库，提供丰富的图表组件
 */

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts'

/**
 * 年度月度数据
 *
 * 包含 12 个月的数据，每月的 total 字段表示该月的总收入。
 * 注意：当前数据是随机生成的，用于演示目的。
 * 实际项目中，这些数据应该从 API 或状态管理中获取。
 */
const data = [
  {
    name: 'Jan',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Feb',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Mar',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Apr',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'May',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Jun',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Jul',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Aug',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Sep',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Oct',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Nov',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: 'Dec',
    total: Math.floor(Math.random() * 5000) + 1000,
  },
]

/**
 * Overview 年度概览图表组件
 *
 * 渲染一个响应式的柱状图，展示全年的收入数据。
 *
 * 图表配置：
 * - 响应式容器：宽度 100%，高度 350px
 * - X 轴：显示月份名称（name）
 * - Y 轴：显示金额数值，格式化添加 $ 符号
 * - 柱子：使用主题色填充（fill-primary），圆角 [4, 4, 0, 0]
 *
 * @returns {JSX.Element} 概览图表组件
 */
export function Overview() {
  return (
    // 响应式容器：根据父容器自动调整尺寸
    <ResponsiveContainer width='100%' height={350}>
      {/* 柱状图 */}
      <BarChart data={data}>
        {/* X 轴：月份 */}
        <XAxis
          dataKey='name' // 数据字段名
          stroke='#888888' // 轴线颜色
          fontSize={12} // 字体大小
          tickLine={false} // 隐藏刻度线
          axisLine={false} // 隐藏轴线
        />

        {/* Y 轴：金额 */}
        <YAxis
          direction='ltr' // 文字方向：从左到右
          stroke='#888888' // 轴线颜色
          fontSize={12} // 字体大小
          tickLine={false} // 隐藏刻度线
          axisLine={false} // 隐藏轴线
          tickFormatter={(value) => `$${value}`} // 数值格式化：添加 $ 符号
        />

        {/* 柱子系列 */}
        <Bar
          dataKey='total' // 数据字段名
          fill='currentColor' // 填充颜色：使用当前颜色
          radius={[4, 4, 0, 0]} // 圆角：[左上, 右上, 右下, 左下]
          className='fill-primary' // CSS 类名：使用主题主色
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
