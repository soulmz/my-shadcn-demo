import { useTranslation } from 'react-i18next'

import { Separator } from '@/components/ui/separator'
import { SidebarTrigger } from '@/components/ui/sidebar'

import { ContentWidthSelector } from './content-width-selector'
import { LocaleToggle } from './locale-toggle'
import { RadiusSelector } from './radius-selector'
import { ThemeToggle } from './theme-toggle'

export function Header() {
  const { t } = useTranslation()

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      {/* 页面标题区域 */}
      <div className="flex-1">
        <h1 className="text-sm font-medium">{t('header.title')}</h1>
      </div>

      {/* 工具栏 */}
      <div className="flex items-center gap-1">
        <ContentWidthSelector />
        <RadiusSelector />
        <LocaleToggle />
        <ThemeToggle />
      </div>
    </header>
  )
}

export { ThemeToggle } from './theme-toggle'
export { LocaleToggle } from './locale-toggle'
export { RadiusSelector } from './radius-selector'
export { ContentWidthSelector } from './content-width-selector'
