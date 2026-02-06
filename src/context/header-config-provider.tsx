/**
 * Header 配置 Context Provider
 * 用于在页面组件中设置 Header 配置，由 AuthenticatedLayout 读取
 */
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import type { HeaderConfig } from '@/types/header'

interface HeaderConfigContextValue {
  config: HeaderConfig
  setConfig: (config: HeaderConfig) => void
}

const HeaderConfigContext = createContext<HeaderConfigContextValue | null>(null)

/**
 * HeaderConfigProvider 组件
 * 包裹在 AuthenticatedLayout 中，为所有子页面提供 Header 配置能力
 */
export function HeaderConfigProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<HeaderConfig>({})

  return (
    <HeaderConfigContext.Provider value={{ config, setConfig }}>
      {children}
    </HeaderConfigContext.Provider>
  )
}

/**
 * useHeaderConfig Hook
 * 在 AuthenticatedLayout 中使用，读取当前的 Header 配置
 */
export function useHeaderConfig() {
  const context = useContext(HeaderConfigContext)
  if (!context) {
    throw new Error('useHeaderConfig must be used within HeaderConfigProvider')
  }
  return context.config
}

/**
 * useSetHeaderConfig Hook
 * 在页面组件中使用，设置当前页面的 Header 配置
 *
 * @example
 * ```tsx
 * function Dashboard() {
 *   useSetHeaderConfig({
 *     leftSlot: <TopNav links={links} />,
 *     rightSlot: <Button>Download</Button>,
 *   })
 *
 *   return <div>Dashboard Content</div>
 * }
 * ```
 */
export function useSetHeaderConfig(config: HeaderConfig) {
  const context = useContext(HeaderConfigContext)
  if (!context) {
    throw new Error(
      'useSetHeaderConfig must be used within HeaderConfigProvider'
    )
  }

  const { setConfig } = context
  const configRef = useRef<HeaderConfig>(config)

  // 使用 useEffect 在组件挂载/更新时设置配置
  // 使用 ref 存储 config，避免因对象引用变化导致无限循环
  // 组件卸载时重置为空配置
  useEffect(() => {
    configRef.current = config
    setConfig(config)

    // 清理函数：组件卸载时重置配置
    return () => {
      setConfig({})
    }
  }, [config, setConfig])
}
