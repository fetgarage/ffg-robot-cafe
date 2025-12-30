'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { useAuth } from '@/contexts/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface Stats {
  users: { total: number }
  products: { total: number }
  orders: { total: number; pending: number }
  quotes: { total: number; pending: number }
  contacts: { total: number; new: number }
}

export default function AdminPage() {
  const router = useRouter()
  const { user, token, loading: authLoading } = useAuth()
  const [stats, setStats] = useState<Stats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!authLoading) {
      if (!user || user.role !== 'admin') {
        router.push('/')
        return
      }
      fetchStats()
    }
  }, [user, authLoading, router])

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API_URL}/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (response.data.success) {
        setStats(response.data.data)
      }
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  if (authLoading || loading) {
    return (
      <main className="min-h-screen bg-dark-bg">
        <Navbar />
        <div className="pt-24 text-center">
          <p className="text-neon-green">Chargement...</p>
        </div>
        <Footer />
      </main>
    )
  }

  if (!user || user.role !== 'admin') {
    return null
  }

  return (
    <main className="min-h-screen bg-dark-bg">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-neon-green mb-8">Dashboard Admin</h1>

          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-dark-card border border-neon-green/30 p-6">
                <h3 className="text-gray-400 mb-2">Utilisateurs</h3>
                <p className="text-3xl font-bold text-neon-green">{stats.users.total}</p>
              </div>

              <div className="bg-dark-card border border-neon-green/30 p-6">
                <h3 className="text-gray-400 mb-2">Produits</h3>
                <p className="text-3xl font-bold text-neon-green">{stats.products.total}</p>
              </div>

              <div className="bg-dark-card border border-neon-green/30 p-6">
                <h3 className="text-gray-400 mb-2">Commandes</h3>
                <p className="text-3xl font-bold text-neon-green">{stats.orders.total}</p>
                <p className="text-sm text-gray-400 mt-1">{stats.orders.pending} en attente</p>
              </div>

              <div className="bg-dark-card border border-neon-green/30 p-6">
                <h3 className="text-gray-400 mb-2">Devis</h3>
                <p className="text-3xl font-bold text-neon-green">{stats.quotes.total}</p>
                <p className="text-sm text-gray-400 mt-1">{stats.quotes.pending} en attente</p>
              </div>

              <div className="bg-dark-card border border-neon-green/30 p-6">
                <h3 className="text-gray-400 mb-2">Contacts</h3>
                <p className="text-3xl font-bold text-neon-green">{stats.contacts.total}</p>
                <p className="text-sm text-gray-400 mt-1">{stats.contacts.new} nouveaux</p>
              </div>
            </div>
          )}

          <div className="bg-dark-card border border-neon-green/30 p-6">
            <h2 className="text-2xl font-bold text-neon-green mb-4">Actions rapides</h2>
            <div className="space-y-2">
              <p className="text-gray-400">Gestion des produits, commandes, devis et contacts disponible via l'API.</p>
              <p className="text-gray-400">Les fonctionnalités complètes seront ajoutées dans les prochaines versions.</p>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}

