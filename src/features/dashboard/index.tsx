/**
 * @file index.tsx
 * @description Dashboard 首页功能模块
 *
 * 这个模块是 Admin 管理后台的主页/仪表板，展示了典型的后台管理界面元素：
 * - 顶部导航栏（搜索、主题切换、用户头像等）
 * - 关键指标卡片（收入、订阅、销售、活跃用户）
 * - 数据概览图表
 * - 流量分析标签页
 *
 * 设计特点：
 * - 使用 Shadcn UI 组件库构建
 * - 响应式布局（支持移动端和桌面端）
 * - 完整的卡片式设计展示关键业务指标
 * - 支持亮色/暗色主题
 *
 * 页面结构：
 * 1. Header - 顶部导航栏，包含搜索、主题切换、配置抽屉、用户下拉菜单
 * 2. Main - 主内容区域，包含页面标题和 Tabs 标签页
 *    - Overview - 总览标签页，包含指标卡片和图表
 *    - Analytics - 分析标签页，包含流量数据
 *    - Reports - 报表标签页（禁用）
 *    - Notifications - 通知标签页（禁用）
 */

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { TopNav } from '@/components/layout/top-nav'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { Analytics } from './components/analytics'
import { Overview } from './components/overview'
import { RecentSales } from './components/recent-sales'

/**
 * Dashboard 主组件
 *
 * 渲染完整的仪表板页面，包括：
 * - 顶部导航栏（Header）
 *   - TopNav 标签导航
 *   - 搜索框
 *   - 主题切换按钮
 *   - 配置抽屉按钮
 *   - 用户头像下拉菜单
 * - 主内容区域
 *   - 页面标题
 *   - 下载按钮
 *   - 垂直方向的 Tabs 组件
 *     - Overview 标签页：统计卡片 + 图表
 *     - Analytics 标签页：流量分析数据
 *
 * @returns {JSX.Element} 仪表板页面组件
 */
export function Dashboard() {
  return (
    <>
      {/* ===== 顶部导航栏 ===== */}
      <Header>
        {/* 顶部标签导航 */}
        <TopNav links={topNav} />
        {/* 右侧工具栏 */}
        <div className='ms-auto flex items-center space-x-4'>
          <Search />
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      {/* ===== 主内容区域 ===== */}
      <Main>
        {/* 页面标题栏 */}
        <div className='mb-2 flex items-center justify-between space-y-2'>
          <h1 className='text-2xl font-bold tracking-tight'>Dashboard</h1>
          <div className='flex items-center space-x-2'>
            <Button>Download</Button>
          </div>
        </div>

        {/* 垂直标签页容器 */}
        <Tabs
          orientation='vertical'
          defaultValue='overview'
          className='space-y-4'
        >
          {/* 标签列表 - 水平滚动 */}
          <div className='w-full overflow-x-auto pb-2'>
            <TabsList>
              <TabsTrigger value='overview'>Overview</TabsTrigger>
              <TabsTrigger value='analytics'>Analytics</TabsTrigger>
              <TabsTrigger value='reports' disabled>
                Reports
              </TabsTrigger>
              <TabsTrigger value='notifications' disabled>
                Notifications
              </TabsTrigger>
            </TabsList>
          </div>

          {/* ===== Overview 标签页内容 ===== */}
          <TabsContent value='overview' className='space-y-4'>
            {/* 关键指标卡片行 */}
            <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
              {/* 收入卡片 */}
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Total Revenue
                  </CardTitle>
                  {/* 货币图标 SVG */}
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
                    <path d='M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>$45,231.89</div>
                  <p className='text-xs text-muted-foreground'>
                    +20.1% from last month
                  </p>
                </CardContent>
              </Card>

              {/* 订阅卡片 */}
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Subscriptions
                  </CardTitle>
                  {/* 用户图标 SVG */}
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
                    <path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2' />
                    <circle cx='9' cy='7' r='4' />
                    <path d='M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>+2350</div>
                  <p className='text-xs text-muted-foreground'>
                    +180.1% from last month
                  </p>
                </CardContent>
              </Card>

              {/* 销售卡片 */}
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>Sales</CardTitle>
                  {/* 图表图标 SVG */}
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
                    <rect width='20' height='14' x='2' y='5' rx='2' />
                    <path d='M2 10h20' />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>+12,234</div>
                  <p className='text-xs text-muted-foreground'>
                    +19% from last month
                  </p>
                </CardContent>
              </Card>

              {/* 活跃用户卡片 */}
              <Card>
                <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                  <CardTitle className='text-sm font-medium'>
                    Active Now
                  </CardTitle>
                  {/* 活动图标 SVG */}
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
                    <path d='M22 12h-4l-3 9L9 3l-3 9H2' />
                  </svg>
                </CardHeader>
                <CardContent>
                  <div className='text-2xl font-bold'>+573</div>
                  <p className='text-xs text-muted-foreground'>
                    +201 since last hour
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* 图表区域：月度概览 + 最近销售 */}
            <div className='grid grid-cols-1 gap-4 lg:grid-cols-7'>
              {/* 月度概览图表 */}
              <Card className='col-span-1 lg:col-span-4'>
                <CardHeader>
                  <CardTitle>Overview</CardTitle>
                </CardHeader>
                <CardContent className='ps-2'>
                  <Overview />
                </CardContent>
              </Card>

              {/* 最近销售列表 */}
              <Card className='col-span-1 lg:col-span-3'>
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                  <CardDescription>
                    You made 265 sales this month.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentSales />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* ===== Analytics 标签页内容 ===== */}
          <TabsContent value='analytics' className='space-y-4'>
            <Analytics />
          </TabsContent>
        </Tabs>
      </Main>
    </>
  )
}

/**
 * 顶部导航链接配置
 *
 * 定义 Header 中的 TopNav 组件显示的导航链接。
 * 每个链接包含标题、URL、是否激活、是否禁用等属性。
 */
const topNav = [
  {
    title: 'Overview',
    href: 'dashboard/overview',
    isActive: true,
    disabled: false,
  },
  {
    title: 'Customers',
    href: 'dashboard/customers',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Products',
    href: 'dashboard/products',
    isActive: false,
    disabled: true,
  },
  {
    title: 'Settings',
    href: 'dashboard/settings',
    isActive: false,
    disabled: true,
  },
]
