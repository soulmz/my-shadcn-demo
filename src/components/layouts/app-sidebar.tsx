/**
 * @file app-sidebar.tsx
 * @description 应用侧边栏主组件
 *
 * 这个模块是 Admin 管理后台的侧边栏主组件。
 * 整合了团队切换器、导航分组、用户信息和侧边栏轨道。
 *
 * 布局结构：
 * - Header: 团队切换器
 * - Content: 导航分组列表
 * - Footer: 用户导航
 * - Rail: 侧边栏折叠轨道
 *
 * 功能特点：
 * - 从 LayoutContext 获取布局配置
 * - 响应式折叠行为
 * - 多主题变体支持
 */

import { useLayout } from '@/context/layout-provider'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
// import { AppTitle } from './app-title'
import { sidebarData } from './data/sidebar-data'
import { NavGroup } from './nav-group'
import { NavUser } from './nav-user'
import { TeamSwitcher } from './team-switcher'

/**
 * AppSidebar 应用侧边栏组件
 *
 * 渲染完整的侧边栏，包含：
 * 1. SidebarHeader - 顶部区域
 *    - TeamSwitcher（团队切换器）
 * 2. SidebarContent - 内容区域
 *    - 多个 NavGroup（导航分组）
 * 3. SidebarFooter - 底部区域
 *    - NavUser（用户导航）
 * 4. SidebarRail - 折叠轨道（用于触发折叠）
 *
 * 布局配置来源：
 * - collapsible: 折叠模式（来自 LayoutContext）
 * - variant: 变体样式（来自 LayoutContext）
 *
 * @returns {JSX.Element} AppSidebar 组件
 */
export function AppSidebar() {
  // 从 LayoutContext 获取布局配置
  const { collapsible, variant } = useLayout()

  return (
    <Sidebar collapsible={collapsible} variant={variant}>
      {/* ===== 侧边栏头部 ===== */}
      <SidebarHeader>
        {/* 团队切换器 */}
        <TeamSwitcher teams={sidebarData.teams} />

        {/* 替代方案：使用普通应用标题 */}
        {/* Replace <TeamSwitch /> with the following <AppTitle />
         /* if you want to use the normal app title instead of TeamSwitch dropdown */}
        {/* <AppTitle /> */}
      </SidebarHeader>

      {/* ===== 侧边栏内容 ===== */}
      <SidebarContent>
        {/* 遍历渲染导航分组 */}
        {sidebarData.navGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>

      {/* ===== 侧边栏底部 ===== */}
      <SidebarFooter>
        {/* 用户导航 */}
        <NavUser user={sidebarData.user} />
      </SidebarFooter>

      {/* ===== 侧边栏轨道 ===== */}
      {/* 用于控制侧边栏折叠的视觉元素 */}
      <SidebarRail />
    </Sidebar>
  )
}
