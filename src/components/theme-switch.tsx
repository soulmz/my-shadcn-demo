/**
 * @file theme-switch.tsx
 * @description 主题切换组件
 *
 * 这个模块提供了亮色/暗色主题切换功能。
 * 显示一个圆形按钮，点击后展开主题选择菜单。
 *
 * 功能特点：
 * - 亮色模式切换
 * - 暗色模式切换
 * - 系统主题跟随
 * - 动态更新 meta theme-color
 * - 图标动画过渡效果
 *
 * 视觉效果：
 * - 太阳图标和月亮图标交替显示
 * - 缩放和旋转动画效果
 * - 圆角按钮设计
 */

import { useEffect } from 'react'
import { Check, Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTheme } from '@/context/theme-provider'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/**
 * ThemeSwitch 主题切换组件
 *
 * 渲染主题切换按钮：
 * 1. 按钮图标：太阳/月亮动态切换
 * 2. 下拉菜单：亮色、暗色、系统三个选项
 * 3. 选中状态：显示勾选标记
 * 4. 副作用：更新 meta theme-color
 *
 * 动画效果：
 * - 亮色模式：太阳图标显示，月亮图标隐藏
 * - 暗色模式：太阳图标隐藏，月亮图标显示
 * - 切换时带有缩放和旋转动画
 *
 * @returns {JSX.Element} ThemeSwitch 组件
 */
export default function ThemeSwitch() {
  // 从 ThemeContext 获取主题状态和设置函数
  const { theme, setTheme } = useTheme()

  // -------------------- 副作用：更新 meta theme-color --------------------

  /**
   * 当主题变化时，更新 meta 标签的 theme-color
   * 这个标签影响浏览器地址栏等 UI 的颜色
   */
  useEffect(() => {
    // 根据主题设置对应的颜色值
    const themeColor = theme === 'dark' ? '#020817' : '#fff'
    // 获取 meta 标签并更新内容
    const metaThemeColor = document.querySelector("meta[name='theme-color']")
    if (metaThemeColor) metaThemeColor.setAttribute('content', themeColor)
  }, [theme])

  // -------------------- 渲染 --------------------

  return (
    <DropdownMenu modal={false}>
      {/* 触发器按钮 */}
      <DropdownMenuTrigger asChild>
        <Button variant='ghost' size='icon' className='scale-95 rounded-full'>
          {/* 太阳图标 - 亮色模式显示 */}
          <Sun className='size-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90' />
          {/* 月亮图标 - 暗色模式显示 */}
          <Moon className='absolute size-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0' />
          {/* 屏幕阅读器文本 */}
          <span className='sr-only'>Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>

      {/* 下拉菜单内容 */}
      <DropdownMenuContent align='end'>
        {/* 亮色模式选项 */}
        <DropdownMenuItem onClick={() => setTheme('light')}>
          Light{' '}
          <Check
            size={14}
            className={cn('ms-auto', theme !== 'light' && 'hidden')}
          />
        </DropdownMenuItem>

        {/* 暗色模式选项 */}
        <DropdownMenuItem onClick={() => setTheme('dark')}>
          Dark
          <Check
            size={14}
            className={cn('ms-auto', theme !== 'dark' && 'hidden')}
          />
        </DropdownMenuItem>

        {/* 系统主题选项 */}
        <DropdownMenuItem onClick={() => setTheme('system')}>
          System
          <Check
            size={14}
            className={cn('ms-auto', theme !== 'system' && 'hidden')}
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
