'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAuth } from '@/contexts/AuthContext'
import { FiMenu, FiX, FiGlobe } from 'react-icons/fi'

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { user, logout } = useAuth()

  const toggleLanguage = () => {
    setLanguage(language === 'fr' ? 'en' : 'fr')
  }

  return (
    <nav className="fixed top-0 w-full z-50 bg-dark-bg/95 backdrop-blur-sm border-b border-neon-green/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-neon-green glow-effect">FFG</span>
            <span className="text-sm text-gray-400">Robot Café</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-neon-green hover:text-neon-green-dark transition">
              {t('nav.home')}
            </Link>
            <Link href="/products" className="text-gray-300 hover:text-neon-green transition">
              {t('nav.products')}
            </Link>
            <Link href="/contact" className="text-gray-300 hover:text-neon-green transition">
              {t('nav.contact')}
            </Link>
            {user?.role === 'admin' && (
              <Link href="/admin" className="text-gray-300 hover:text-neon-green transition">
                {t('nav.admin')}
              </Link>
            )}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-gray-300 hover:text-neon-green transition"
            >
              <FiGlobe />
              <span>{language.toUpperCase()}</span>
            </button>
            {user ? (
              <button
                onClick={logout}
                className="px-4 py-2 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition"
              >
                {t('nav.logout')}
              </button>
            ) : (
              <Link
                href="/login"
                className="px-4 py-2 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition"
              >
                {t('nav.login')}
              </Link>
            )}
          </div>

          <button
            className="md:hidden text-neon-green"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-dark-surface border-t border-neon-green/30">
          <div className="px-4 py-4 space-y-4">
            <Link href="/" className="block text-neon-green">{t('nav.home')}</Link>
            <Link href="/products" className="block text-gray-300">{t('nav.products')}</Link>
            <Link href="/contact" className="block text-gray-300">{t('nav.contact')}</Link>
            {user?.role === 'admin' && (
              <Link href="/admin" className="block text-gray-300">{t('nav.admin')}</Link>
            )}
            <button
              onClick={toggleLanguage}
              className="flex items-center space-x-1 text-gray-300"
            >
              <FiGlobe />
              <span>{language.toUpperCase()}</span>
            </button>
            {user ? (
              <button onClick={logout} className="block text-gray-300">{t('nav.logout')}</button>
            ) : (
              <Link href="/login" className="block text-gray-300">{t('nav.login')}</Link>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

