/**
 * @file command-menu.tsx
 * @description 命令菜单组件
 *
 * 这个模块提供了全局命令菜单功能。
 * 用户可以通过 ⌘K 快捷键打开，进行导航搜索和主题切换。
 *
 * 功能特点：
 * - 键盘快捷键打开（⌘K）
 * - 侧边栏导航搜索
 * - 主题快速切换
 * - 搜索结果分组显示
 *
 * 内容分组：
 * 1. 侧边栏导航项（来自 sidebarData）
 * 2. 主题设置选项
 */

import React from 'react'
import { useNavigate } from '@tanstack/react-router'
import { ArrowRight, ChevronRight, Laptop, Moon, Sun } from 'lucide-react'
import { useSearch } from '@/context/search-provider'
import { useTheme } from '@/context/theme-provider'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import { sidebarData } from './layouts/data/sidebar-data'
import { ScrollArea } from '@/components/ui/scroll-area'

/**
 * CommandMenu 命令菜单组件
 *
 * 渲染全局命令对话框：
 * 1. 输入框：搜索命令或导航
 * 2. 结果列表：分组显示搜索结果
 * 3. 侧边栏导航项：可直接跳转
 * 4. 主题设置：快速切换主题
 *
 * 快捷键：
 * - ⌘K 或 Ctrl+K：打开命令菜单
 * - Enter：选择当前选中项
 * - Esc：关闭菜单
 *
 * @returns {JSX.Element} CommandMenu 组件
 */
export function CommandMenu() {
  // -------------------- 状态和钩子 --------------------

  const navigate = useNavigate()
  const { setTheme } = useTheme()
  const { open, setOpen } = useSearch()

  // -------------------- 工具函数 --------------------

  /**
   * 执行命令并关闭菜单
   *
   * @param command - 要执行的命令函数
   */
  const runCommand = React.useCallback(
    (command: () => unknown) => {
      setOpen(false)
      command()
    },
    [setOpen]
  )

  // -------------------- 渲染 --------------------

  return (
    <CommandDialog modal open={open} onOpenChange={setOpen}>
      {/* 搜索输入框 */}
      <CommandInput placeholder='Type a command or search...' />

      {/* 结果列表 */}
      <CommandList>
        <ScrollArea type='hover' className='h-72 pe-1'>
          {/* 无结果提示 */}
          <CommandEmpty>No results found.</CommandEmpty>

          {/* 遍历侧边栏导航分组 */}
          {sidebarData.navGroups.map((group) => (
            <CommandGroup key={group.title} heading={group.title}>
              {group.items.map((navItem, i) => {
                // 直接链接项
                if (navItem.url) {
                  return (
                    <CommandItem
                      key={`${navItem.url}-${i}`}
                      value={navItem.title}
                      onSelect={() => {
                        runCommand(() => navigate({ to: navItem.url }))
                      }}
                    >
                      <div className='flex size-4 items-center justify-center'>
                        <ArrowRight className='size-2 text-muted-foreground/80' />
                      </div>
                      {navItem.title}
                    </CommandItem>
                  )
                }

                // 带子菜单的项
                return navItem.items?.map((subItem, i) => (
                  <CommandItem
                    key={`${navItem.title}-${subItem.url}-${i}`}
                    value={`${navItem.title}-${subItem.url}`}
                    onSelect={() => {
                      runCommand(() => navigate({ to: subItem.url }))
                    }}
                  >
                    <div className='flex size-4 items-center justify-center'>
                      <ArrowRight className='size-2 text-muted-foreground/80' />
                    </div>
                    {navItem.title} <ChevronRight /> {subItem.title}
                  </CommandItem>
                ))
              })}
            </CommandGroup>
          ))}

          {/* 分隔线 */}
          <CommandSeparator />

          {/* 主题设置分组 */}
          <CommandGroup heading='Theme'>
            <CommandItem onSelect={() => runCommand(() => setTheme('light'))}>
              <Sun /> <span>Light</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('dark'))}>
              <Moon className='scale-90' />
              <span>Dark</span>
            </CommandItem>
            <CommandItem onSelect={() => runCommand(() => setTheme('system'))}>
              <Laptop />
              <span>System</span>
            </CommandItem>
          </CommandGroup>
        </ScrollArea>
      </CommandList>
    </CommandDialog>
  )
}
