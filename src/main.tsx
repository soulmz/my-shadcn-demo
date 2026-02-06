// 引入样式
import "@/styles/index.css"
// 引入 i18n 配置
import "@/i18n"

import { QueryCache, QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { createRouter, RouterProvider } from "@tanstack/react-router"
import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { toast } from "sonner"

// Generated Routes
import { routeTree } from "@/routeTree.gen"
import { handleServerError, handleGenericError } from "@/lib/handle-server-error"
import { ThemeProvider } from "@/context/theme-provider"
import { FontProvider } from "@/context/font-provider"
import { DirectionProvider } from "@/context/direction-provider"

// 创建 tanStack Query 客户端，配置全局查询和变更选项
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 设置默认的查询配置
      retry: (failureCount, error) => {
        // eslint-disable-next-line no-console
        if (import.meta.env.DEV) console.log({ failureCount, error })
        // 开发环境不重试
        if (failureCount >= 0 && import.meta.env.DEV) return false
        // 生产环境最多重试3次
        if (failureCount > 3 && import.meta.env.PROD) return false

        return !(
          error instanceof AxiosError && [401, 403].includes(error.response?.status ?? 0)
        )
      },
      // 生产环境自动重试
      refetchOnWindowFocus: import.meta.env.PROD,
      staleTime: 10 * 1000,
    },
    // 设置默认的变更配置
    mutations: {
      onError: (error) => {
        // 处理变更错误
        handleGenericError(error)
        if (error instanceof AxiosError && error.response?.status === 304) {
          // 内容未修改，不显示错误提示
          toast.error("Content not modified!")
        }
      }
    }
  },
  queryCache: new QueryCache({
    onError: (error) => {
      if (error) {
        handleServerError(error, router)
      }
    },
  }),
})

// 创建路由
const router = createRouter({
  routeTree,
  context: {
    queryClient,
  },
  // 预加载策略，intent表示在用户悬停或点击链接时预加载
  defaultPreload: "intent",
  // 预加载过期时间，0表示不预加载过期数据
  defaultPreloadStaleTime: 0
})


// Register the router instance for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}


/**
 * 应用渲染入口
 * 使用 StrictMode 确保发现潜在问题
 * 仅在根元素为空时渲染，防止 HMR 重复渲染
 */
const rootElement = document.getElementById('root')!
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement)
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <FontProvider>
            <DirectionProvider>
              <RouterProvider router={router} />
            </DirectionProvider>
          </FontProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </StrictMode>
  )
}
