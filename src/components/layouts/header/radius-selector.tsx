import { Circle } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useSettingsStore, type Radius } from '@/stores/settings-store'

export function RadiusSelector() {
  const { t } = useTranslation()
  const { radius, setRadius } = useSettingsStore()

  const radiusOptions: { value: Radius; label: string }[] = [
    { value: 0, label: t('radius.none') },
    { value: 0.3, label: t('radius.sm') },
    { value: 0.5, label: t('radius.md') },
    { value: 0.75, label: t('radius.lg') },
    { value: 1.0, label: t('radius.full') },
  ]

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Circle className="h-4 w-4" />
          <span className="sr-only">{t('radius.label')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {radiusOptions.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => setRadius(item.value)}
            className={radius === item.value ? 'bg-accent' : ''}
          >
            <div className="flex items-center gap-2">
              <div
                className="h-4 w-4 border border-foreground/20 bg-foreground/10"
                style={{ borderRadius: `${item.value * 0.5}rem` }}
              />
              <span>{item.label}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
