import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'light' | 'dark' | 'system'
export type Locale = 'en' | 'zh-CN'
export type Radius = 0 | 0.3 | 0.5 | 0.75 | 1.0
export type ContentWidth = 'compact' | 'standard' | 'wide'
export type FontFamily = 'inter' | 'manrope'

interface SettingsState {
  // 主题设置
  theme: Theme
  setTheme: (theme: Theme) => void

  // 语言设置
  locale: Locale
  setLocale: (locale: Locale) => void

  // 圆角大小
  radius: Radius
  setRadius: (radius: Radius) => void

  // 内容宽度
  contentWidth: ContentWidth
  setContentWidth: (width: ContentWidth) => void

  // 字体
  fontFamily: FontFamily
  setFontFamily: (font: FontFamily) => void
}

// 应用主题到 DOM
function applyTheme(theme: Theme) {
  const root = document.documentElement
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
  const resolvedTheme = theme === 'system' ? systemTheme : theme

  root.classList.remove('light', 'dark')
  root.classList.add(resolvedTheme)
}

// 应用圆角到 CSS 变量
function applyRadius(radius: Radius) {
  document.documentElement.style.setProperty('--radius', `${radius}rem`)
}

// 应用字体到 CSS 变量
function applyFontFamily(font: FontFamily) {
  document.documentElement.style.setProperty(
    '--font-sans',
    font === 'inter' ? 'var(--font-inter)' : 'var(--font-manrope)'
  )
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      // 默认值
      theme: 'system',
      locale: 'zh-CN',
      radius: 0.5,
      contentWidth: 'standard',
      fontFamily: 'inter',

      // 设置主题
      setTheme: (theme) => {
        applyTheme(theme)
        set({ theme })
      },

      // 设置语言
      setLocale: (locale) => {
        set({ locale })
      },

      // 设置圆角
      setRadius: (radius) => {
        applyRadius(radius)
        set({ radius })
      },

      // 设置内容宽度
      setContentWidth: (contentWidth) => {
        set({ contentWidth })
      },

      // 设置字体
      setFontFamily: (fontFamily) => {
        applyFontFamily(fontFamily)
        set({ fontFamily })
      },
    }),
    {
      name: 'app-settings',
      // 初始化时应用存储的设置
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyTheme(state.theme)
          applyRadius(state.radius)
          applyFontFamily(state.fontFamily)
        }
      },
    }
  )
)

// 监听系统主题变化
if (typeof window !== 'undefined') {
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', () => {
      const { theme } = useSettingsStore.getState()
      if (theme === 'system') {
        applyTheme('system')
      }
    })
}
