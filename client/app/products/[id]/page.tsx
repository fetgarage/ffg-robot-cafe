'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import axios from 'axios'
import { useLanguage } from '@/contexts/LanguageContext'
import { useAuth } from '@/contexts/AuthContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import QuoteModal from '@/components/QuoteModal'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface Product {
  _id: string
  name: string
  description: string
  price: number
  rentalPrice?: {
    monthly?: number
    daily?: number
  }
  images: string[]
  specifications?: {
    capacity?: string
    dimensions?: string
    weight?: string
    power?: string
    features?: string[]
  }
}

export default function ProductDetailPage() {
  const params = useParams()
  const { language } = useLanguage()
  const { user } = useAuth()
  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [showQuoteModal, setShowQuoteModal] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchProduct()
    }
  }, [params.id, language])

  const fetchProduct = async () => {
    try {
      const response = await axios.get(`${API_URL}/products/${params.id}?lang=${language}`)
      if (response.data.success) {
        setProduct(response.data.data)
      }
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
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

  if (!product) {
    return (
      <main className="min-h-screen bg-dark-bg">
        <Navbar />
        <div className="pt-24 text-center">
          <p className="text-neon-green">Produit non trouvé</p>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-dark-bg">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              {product.images && product.images.length > 0 && (
                <div className="w-full h-96 bg-dark-card border border-neon-green/30 mb-4 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>

            <div>
              <h1 className="text-4xl font-bold text-neon-green mb-4">{product.name}</h1>
              <p className="text-gray-300 mb-6">{product.description}</p>

              <div className="mb-6">
                <p className="text-3xl font-bold text-neon-green mb-2">
                  €{product.price.toFixed(2)}
                </p>
                {product.rentalPrice && (
                  <div className="text-gray-400">
                    <p>Location mensuelle: €{product.rentalPrice.monthly?.toFixed(2)}</p>
                    <p>Location journalière: €{product.rentalPrice.daily?.toFixed(2)}</p>
                  </div>
                )}
              </div>

              {product.specifications && (
                <div className="mb-6 border-t border-neon-green/30 pt-6">
                  <h2 className="text-xl font-bold text-neon-green mb-4">Spécifications</h2>
                  <div className="space-y-2 text-gray-300">
                    {product.specifications.capacity && (
                      <p>Capacité: {product.specifications.capacity}</p>
                    )}
                    {product.specifications.dimensions && (
                      <p>Dimensions: {product.specifications.dimensions}</p>
                    )}
                    {product.specifications.weight && (
                      <p>Poids: {product.specifications.weight}</p>
                    )}
                    {product.specifications.power && (
                      <p>Puissance: {product.specifications.power}</p>
                    )}
                    {product.specifications.features && product.specifications.features.length > 0 && (
                      <div>
                        <p className="font-bold mb-2">Caractéristiques:</p>
                        <ul className="list-disc list-inside space-y-1">
                          {product.specifications.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                <button
                  onClick={() => setShowQuoteModal(true)}
                  className="w-full py-3 bg-neon-green text-black font-bold hover:bg-neon-green-dark transition"
                >
                  Demander un devis
                </button>
                {!user && (
                  <p className="text-sm text-gray-400 text-center">
                    Connectez-vous pour demander un devis
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showQuoteModal && (
        <QuoteModal
          product={product}
          onClose={() => setShowQuoteModal(false)}
        />
      )}

      <Footer />
    </main>
  )
}

