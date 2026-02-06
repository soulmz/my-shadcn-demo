/**
 * @file analytics.tsx
 * @description 流量分析组件
 *
 * 这个模块展示了网站的流量分析数据，包括：
 * - 流量概览图表
 * - 关键指标卡片（点击量、访客数、跳出率、会话时长）
 * - 来源分析（Referrers）
 * - 设备分析（Devices）
 *
 * 设计特点：
 * - 使用响应式卡片布局
 * - 集成了 AnalyticsChart 图表组件
 * - 支持进度条列表展示（SimpleBarList）
 */

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { AnalyticsChart } from './analytics-chart'

/**
 * Analytics 流量分析组件
 *
 * 渲染完整的流量分析页面，包含：
 * 1. 流量趋势图表（AnalyticsChart）
 * 2. 四个关键指标卡片：
 *    - Total Clicks（总点击量）
 *    - Unique Visitors（独立访客）
 *    - Bounce Rate（跳出率）
 *    - Avg. Session（平均会话时长）
 * 3. 来源分析卡片（Referrers）
 * 4. 设备分析卡片（Devices）
 *
 * @returns {JSX.Element} 流量分析组件
 */
export function Analytics() {
  return (
    <div className='space-y-4'>
      {/* 流量趋势图表卡片 */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Overview</CardTitle>
          <CardDescription>Weekly clicks and unique visitors</CardDescription>
        </CardHeader>
        <CardContent className='px-6'>
          <AnalyticsChart />
        </CardContent>
      </Card>

      {/* 关键指标卡片行 */}
      <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
        {/* 总点击量卡片 */}
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Total Clicks</CardTitle>
            {/* 趋势图图标 */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              className='h-4 w-4 text-muted-foreground'
            >
              <path d='M3 3v18h18' />
              <path d='M7 15l4-4 4 4 4-6' />
            </svg>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>1,248</div>
            <p className='text-xs text-muted-foreground'>+12.4% vs last week</p>
          </CardContent>
        </Card>

        {/* 独立访客卡片 */}
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>
              Unique Visitors
            </CardTitle>
            {/* 用户图标 */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              className='h-4 w-4 text-muted-foreground'
            >
              <circle cx='12' cy='7' r='4' />
              <path d='M6 21v-2a6 6 0 0 1 12 0v2' />
            </svg>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>832</div>
            <p className='text-xs text-muted-foreground'>+5.8% vs last week</p>
          </CardContent>
        </Card>

        {/* 跳出率卡片 */}
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Bounce Rate</CardTitle>
            {/* 波动图图标 */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              className='h-4 w-4 text-muted-foreground'
            >
              <path d='M3 12h6l3 6 3-6h6' />
            </svg>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>42%</div>
            <p className='text-xs text-muted-foreground'>-3.2% vs last week</p>
          </CardContent>
        </Card>

        {/* 平均会话时长卡片 */}
        <Card>
          <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
            <CardTitle className='text-sm font-medium'>Avg. Session</CardTitle>
            {/* 时钟图标 */}
            <svg
              xmlns='http://www.w3.org/2000/svg'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth='2'
              className='h-4 w-4 text-muted-foreground'
            >
              <circle cx='12' cy='12' r='10' />
              <path d='M12 6v6l4 2' />
            </svg>
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>3m 24s</div>
            <p className='text-xs text-muted-foreground'>+18s vs last week</p>
          </CardContent>
        </Card>
      </div>

      {/* 来源和设备分析卡片行 */}
      <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
        {/* 来源分析卡片 */}
        <Card className='col-span-1 lg:col-span-4'>
          <CardHeader>
            <CardTitle>Referrers</CardTitle>
            <CardDescription>Top sources driving traffic</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: 'Direct', value: 512 },
                { name: 'Product Hunt', value: 238 },
                { name: 'Twitter', value: 174 },
                { name: 'Blog', value: 104 },
              ]}
              barClass='bg-primary'
              valueFormatter={(n) => `${n}`}
            />
          </CardContent>
        </Card>

        {/* 设备分析卡片 */}
        <Card className='col-span-1 lg:col-span-3'>
          <CardHeader>
            <CardTitle>Devices</CardTitle>
            <CardDescription>How users access your app</CardDescription>
          </CardHeader>
          <CardContent>
            <SimpleBarList
              items={[
                { name: 'Desktop', value: 74 },
                { name: 'Mobile', value: 22 },
                { name: 'Tablet', value: 4 },
              ]}
              barClass='bg-muted-foreground'
              valueFormatter={(n) => `${n}%`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

/**
 * 简单条形列表组件
 *
 * 渲染带有进度条的列表，用于展示占比数据。
 * 进度条会根据数值自动计算宽度百分比。
 *
 * 功能特点：
 * - 自动计算最大值为 100% 基准
 * - 支持自定义数值格式化函数
 * - 支持自定义进度条颜色
 * - 响应式设计
 *
 * @param props - 组件属性
 * @param props.items - 数据列表，每项包含名称和数值
 * @param props.valueFormatter - 数值格式化函数
 * @param props.barClass - 进度条 CSS 类名
 * @returns {JSX.Element} 条形列表组件
 */
function SimpleBarList({
  items,
  valueFormatter,
  barClass,
}: {
  items: { name: string; value: number }[]
  valueFormatter: (n: number) => string
  barClass: string
}) {
  // 计算最大值作为 100% 基准
  const max = Math.max(...items.map((i) => i.value), 1)

  return (
    <ul className='space-y-3'>
      {items.map((i) => {
        // 计算进度条宽度百分比
        const width = `${Math.round((i.value / max) * 100)}%`
        return (
          <li key={i.name} className='flex items-center justify-between gap-3'>
            {/* 左侧：名称和进度条 */}
            <div className='min-w-0 flex-1'>
              <div className='mb-1 truncate text-xs text-muted-foreground'>
                {i.name}
              </div>
              {/* 进度条背景 */}
              <div className='h-2.5 w-full rounded-full bg-muted'>
                {/* 进度条填充 */}
                <div
                  className={`h-2.5 rounded-full ${barClass}`}
                  style={{ width }}
                />
              </div>
            </div>
            {/* 右侧：格式化后的数值 */}
            <div className='ps-2 text-xs font-medium tabular-nums'>
              {valueFormatter(i.value)}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
