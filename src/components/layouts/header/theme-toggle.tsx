import { Moon, Sun, Monitor } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useSettingsStore, type Theme } from '@/stores/settings-store'

export function ThemeToggle() {
  const { t } = useTranslation()
  const { theme, setTheme } = useSettingsStore()

  const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
    { value: 'light', label: t('theme.light'), icon: <Sun className="h-4 w-4" /> },
    { value: 'dark', label: t('theme.dark'), icon: <Moon className="h-4 w-4" /> },
    { value: 'system', label: t('theme.system'), icon: <Monitor className="h-4 w-4" /> },
  ]

  const currentTheme = themes.find((t) => t.value === theme)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          {currentTheme?.icon}
          <span className="sr-only">{t('theme.toggle')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {themes.map((item) => (
          <DropdownMenuItem
            key={item.value}
            onClick={() => setTheme(item.value)}
            className="flex items-center gap-2"
          >
            {item.icon}
            <span>{item.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
