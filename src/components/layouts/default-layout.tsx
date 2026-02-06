import { Outlet } from '@tanstack/react-router'
import { getCookie } from '@/lib/cookies'
import { cn } from '@/lib/utils'
import { LayoutProvider } from '@/context/layout-provider'
import { SearchProvider } from '@/context/search-provider'
import { SidebarInset, SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layouts/app-sidebar'
import { SkipToMain } from '@/components/skip-to-main'
import { Header } from './header'
import ThemeSwitch from '@/components/theme-switch'
import { ConfigDrawer } from '@/components/config-drawer'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { PageBreadcrumb } from '@/components/layouts/page-breadcrumb'
import { Main } from './main'
import { useHeaderConfig, HeaderConfigProvider } from '@/context/header-config-provider'


type DefaultLayoutProps = {
  children?: React.ReactNode
}

export function DefaultLayout({ children }: DefaultLayoutProps) {
  const defaultOpen = getCookie('sidebar_state') !== 'false'
  return (
    <SearchProvider>
      <LayoutProvider>
        <SidebarProvider defaultOpen={defaultOpen}>
          <HeaderConfigProvider>
            <SkipToMain />
            <AppSidebar />
            <SidebarInset
              className={cn(
                // Set content container, so we can use container queries
                '@container/content',

                // If layout is fixed, set the height
                // to 100svh to prevent overflow
                'has-data-[layout=fixed]:h-svh',

                // If layout is fixed and sidebar is inset,
                // set the height to 100svh - spacing (total margins) to prevent overflow
                'peer-data-[variant=inset]:has-data-[layout=fixed]:h-[calc(100svh-(var(--spacing)*4))]'
              )}
            >
              {/* 动态 Header 组件 */}
              <DynamicHeader />

              {/* 主内容区域 */}
              <Main>{children ?? <Outlet />}</Main>
            </SidebarInset>
          </HeaderConfigProvider>
        </SidebarProvider>
      </LayoutProvider>
    </SearchProvider>
  )
}

/**
 * 动态 Header 组件
 * 从 HeaderConfigProvider 读取配置并渲染
 */
function DynamicHeader() {
  const headerConfig = useHeaderConfig()

  // 解构 Header 配置
  const {
    leftSlot,
    rightSlot,
    fixed = false,
    showSearch = true,
    searchPlaceholder = 'Search...',
    breadcrumb,
  } = headerConfig

  return (
    <Header fixed={fixed}>
      {/* 左侧插槽：面包屑或自定义内容 */}
      {breadcrumb && breadcrumb.length > 0 ? (
        <PageBreadcrumb items={breadcrumb} />
      ) : (
        leftSlot
      )}

      {/* 右侧工具栏 */}
      <div className='ms-auto flex items-center space-x-4'>
        {/* 页面特定的操作按钮 */}
        {rightSlot}

        {/* 搜索框 */}
        {showSearch && <Search placeholder={searchPlaceholder} />}

        {/* 主题切换 */}
        <ThemeSwitch />

        {/* 配置抽屉 */}
        <ConfigDrawer />

        {/* 用户下拉菜单 */}
        <ProfileDropdown />
      </div>
    </Header>
  )
}
