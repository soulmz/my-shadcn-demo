import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

import en from './locales/en.json'
import zhCN from './locales/zh-CN.json'

// 从 localStorage 获取保存的语言设置
const getSavedLocale = (): string => {
  try {
    const settings = localStorage.getItem('app-settings')
    if (settings) {
      const parsed = JSON.parse(settings)
      return parsed.state?.locale || 'zh-CN'
    }
  } catch {
    // 忽略解析错误
  }
  return 'zh-CN'
}

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      'zh-CN': { translation: zhCN },
    },
    lng: getSavedLocale(),
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, // React 已经默认转义
    },
  })

export default i18n
