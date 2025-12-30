'use client'

import { useState } from 'react'
import axios from 'axios'
import { useAuth } from '@/contexts/AuthContext'
import { useLanguage } from '@/contexts/LanguageContext'
import { FiX } from 'react-icons/fi'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface QuoteModalProps {
  product: {
    _id: string
    name: string
    price: number
    rentalPrice?: {
      monthly?: number
      daily?: number
    }
  }
  onClose: () => void
}

export default function QuoteModal({ product, onClose }: QuoteModalProps) {
  const { token, user } = useAuth()
  const { language } = useLanguage()
  const [type, setType] = useState<'purchase' | 'rental'>('purchase')
  const [quantity, setQuantity] = useState(1)
  const [rentalPeriod, setRentalPeriod] = useState<'daily' | 'monthly'>('monthly')
  const [notes, setNotes] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user || !token) {
      alert('Veuillez vous connecter')
      return
    }

    setLoading(true)

    try {
      const price = type === 'purchase'
        ? product.price * quantity
        : (rentalPeriod === 'monthly' ? product.rentalPrice?.monthly : product.rentalPrice?.daily) || 0 * quantity

      const response = await axios.post(
        `${API_URL}/quotes`,
        {
          products: [{
            productId: product._id,
            quantity,
            type,
            rentalPeriod: type === 'rental' ? rentalPeriod : undefined
          }],
          notes,
          language
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      if (response.data.success) {
        setSuccess(true)
        setTimeout(() => {
          onClose()
        }, 2000)
      }
    } catch (error: any) {
      alert(error.response?.data?.message || 'Erreur lors de la création du devis')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
        <div className="bg-dark-card border border-neon-green p-8 max-w-md w-full mx-4">
          <p className="text-neon-green text-center text-xl">Devis créé avec succès !</p>
          <p className="text-gray-400 text-center mt-2">Vous recevrez un email avec les détails.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-card border border-neon-green p-8 max-w-md w-full relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neon-green hover:text-neon-green-dark"
        >
          <FiX size={24} />
        </button>

        <h2 className="text-2xl font-bold text-neon-green mb-6">Demander un devis</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-300 mb-2">Type</label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="purchase"
                  checked={type === 'purchase'}
                  onChange={(e) => setType(e.target.value as 'purchase')}
                  className="mr-2"
                />
                <span className="text-gray-300">Achat</span>
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="rental"
                  checked={type === 'rental'}
                  onChange={(e) => setType(e.target.value as 'rental')}
                  className="mr-2"
                />
                <span className="text-gray-300">Location</span>
              </label>
            </div>
          </div>

          {type === 'rental' && (
            <div>
              <label className="block text-gray-300 mb-2">Période</label>
              <select
                value={rentalPeriod}
                onChange={(e) => setRentalPeriod(e.target.value as 'daily' | 'monthly')}
                className="w-full bg-dark-bg border border-neon-green/30 text-neon-green p-2"
              >
                <option value="monthly">Mensuel</option>
                <option value="daily">Journalier</option>
              </select>
            </div>
          )}

          <div>
            <label className="block text-gray-300 mb-2">Quantité</label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(parseInt(e.target.value))}
              className="w-full bg-dark-bg border border-neon-green/30 text-neon-green p-2"
            />
          </div>

          <div>
            <label className="block text-gray-300 mb-2">Notes (optionnel)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={4}
              className="w-full bg-dark-bg border border-neon-green/30 text-neon-green p-2"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-neon-green text-black font-bold hover:bg-neon-green-dark transition disabled:opacity-50"
          >
            {loading ? 'Création...' : 'Créer le devis'}
          </button>
        </form>
      </div>
    </div>
  )
}

