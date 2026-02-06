import type { LucideIcon } from 'lucide-react'
import * as LucideIcons from 'lucide-react'

interface IconPlaceholderProps {
  lucide?: string
  tabler?: string
  hugeicons?: string
  phosphor?: string
  remixicon?: string
  className?: string
}

/**
 * 图标占位组件 - 根据传入的图标名称渲染 Lucide 图标
 * 支持多种图标库名称映射，但实际只使用 lucide-react
 */
export function IconPlaceholder({
  lucide,
  className,
}: IconPlaceholderProps) {
  // 移除 "Icon" 后缀以匹配 lucide-react 的命名
  const iconName = lucide?.replace(/Icon$/, '') as keyof typeof LucideIcons

  if (!iconName) {
    return null
  }

  const Icon = LucideIcons[iconName] as LucideIcon

  if (!Icon) {
    // 如果找不到图标，返回默认图标
    const DefaultIcon = LucideIcons.Circle
    return <DefaultIcon className={className} />
  }

  return <Icon className={className} />
}
