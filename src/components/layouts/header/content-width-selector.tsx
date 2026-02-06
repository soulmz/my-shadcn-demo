import { Columns2, Columns3, Maximize2 } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useSettingsStore, type ContentWidth } from '@/stores/settings-store'

export function ContentWidthSelector() {
  const { t } = useTranslation()
  const { contentWidth, setContentWidth } = useSettingsStore()

  const widthOptions: { value: ContentWidth; label: string; icon: React.ReactNode }[] = [
    { value: 'compact', label: t('contentWidth.compact'), icon: <Columns2 className="h-4 w-4" /> },
    { value: 'standard', label: t('contentWidth.standard'), icon: <Columns3 className="h-4 w-4" /> },
    { value: 'wide', label: t('contentWidth.wide'), icon: <Maximize2 className="h-4 w-4" /> },
  ]

  const currentWidth = widthOptions.find((w) => w.value === contentWidth)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          {currentWidth?.icon}
          <span className="sr-only">{t('contentWidth.label')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {widthOptions.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => setContentWidth(item.value)}
            className={contentWidth === item.value ? 'bg-accent' : ''}
          >
            <div className="flex items-center gap-2">
              {item.icon}
              <span>{item.label}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
