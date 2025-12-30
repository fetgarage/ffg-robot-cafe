'use client'

import { useState } from 'react'
import axios from 'axios'
import { useLanguage } from '@/contexts/LanguageContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

export default function ContactPage() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await axios.post(`${API_URL}/contacts`, {
        ...formData,
        language
      })

      if (response.data.success) {
        setSuccess(true)
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          subject: '',
          message: ''
        })
        setTimeout(() => setSuccess(false), 5000)
      }
    } catch (error) {
      alert('Erreur lors de l\'envoi du message')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-dark-bg">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold text-neon-green mb-8 text-center">
            Contactez-nous
          </h1>

          {success && (
            <div className="mb-6 p-4 bg-neon-green/20 border border-neon-green text-neon-green text-center">
              Message envoyé avec succès ! Vous recevrez une réponse automatique par email.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2">Nom *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Email *</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Téléphone</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Entreprise</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Sujet *</label>
              <input
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2">Message *</label>
              <textarea
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-dark-card border border-neon-green/30 text-neon-green p-3 focus:border-neon-green focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-neon-green text-black font-bold hover:bg-neon-green-dark transition disabled:opacity-50"
            >
              {loading ? 'Envoi...' : 'Envoyer'}
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  )
}

