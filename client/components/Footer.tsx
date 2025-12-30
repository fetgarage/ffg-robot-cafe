'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-dark-bg border-t border-neon-green/30 py-8 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} FFG Robot Café. {t('footer.rights')}
        </p>
      </div>
    </footer>
  )
}

