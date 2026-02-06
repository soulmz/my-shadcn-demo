/**
 * Header 配置类型定义
 * 用于通过路由 meta 配置页面级别的 Header 布局
 */
import type { ReactNode } from 'react'

/**
 * 面包屑导航项
 */
export interface BreadcrumbItem {
  /** 显示文本 */
  label: string
  /** 链接地址（可选，最后一项通常不需要链接） */
  href?: string
}

/**
 * Header 配置接口
 * 通过路由 meta 传递给 AuthenticatedLayout
 */
export interface HeaderConfig {
  /**
   * 左侧插槽内容
   * 例如：TopNav 导航标签、面包屑导航等
   */
  leftSlot?: ReactNode

  /**
   * 右侧插槽内容（在默认工具栏之前）
   * 例如：页面特定的操作按钮
   */
  rightSlot?: ReactNode

  /**
   * 是否固定 Header
   * @default false
   */
  fixed?: boolean

  /**
   * 是否显示搜索框
   * @default true
   */
  showSearch?: boolean

  /**
   * 搜索框占位符文本
   * @default "Search..."
   */
  searchPlaceholder?: string

  /**
   * 面包屑导航配置
   * 如果提供，将自动渲染面包屑导航到 leftSlot
   */
  breadcrumb?: BreadcrumbItem[]
}

/**
 * 路由 Meta 类型扩展
 * 用于 TanStack Router 的类型安全
 */
export interface RouteMeta {
  header?: HeaderConfig
}
