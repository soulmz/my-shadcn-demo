// 根路由(所有页面的外层)
import {createRootRouteWithContext, Outlet} from '@tanstack/react-router'
import {Toaster} from 'sonner'
import type {QueryClient} from "@tanstack/react-query";
import {NavigationProgress} from "@/components/navigation-progress.tsx";
import {TanStackRouterDevtools} from "@tanstack/react-router-devtools";
import {ReactQueryDevtools} from "@tanstack/react-query-devtools";

// 根路由组件
export const Route = createRootRouteWithContext<{
  queryClient: QueryClient
}>()({
  component: () => {
    return (
        <>
          <NavigationProgress/>
          <Outlet/>
          <Toaster duration={5000}/>
          {/* 开发环境显示调试工具 */}
          {import.meta.env.DEV && (
              <>
                {/* React Query 调试工具 */}
                <ReactQueryDevtools buttonPosition="bottom-left"/>
                 {/* TanStack Router 调试工具 */}
                <TanStackRouterDevtools position="bottom-right"/>
              </>
          )}
        </>
    )
  }
})
