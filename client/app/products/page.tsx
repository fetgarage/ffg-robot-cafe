'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { useLanguage } from '@/contexts/LanguageContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { motion } from 'framer-motion'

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
  category: string
  specifications?: {
    capacity?: string
    dimensions?: string
    weight?: string
    power?: string
    features?: string[]
  }
}

export default function ProductsPage() {
  const { language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState<string>('')

  useEffect(() => {
    fetchProducts()
  }, [category, language])

  const fetchProducts = async () => {
    try {
      const url = category
        ? `${API_URL}/products?category=${category}&lang=${language}`
        : `${API_URL}/products?lang=${language}`
      const response = await axios.get(url)
      if (response.data.success) {
        setProducts(response.data.data)
      }
    } catch (error) {
      console.error('Erreur:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-dark-bg">
      <Navbar />
      <div className="pt-24 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold text-neon-green mb-8 text-center">
            Catalogue
          </h1>

          <div className="flex justify-center mb-8 space-x-4">
            <button
              onClick={() => setCategory('')}
              className={`px-4 py-2 border ${
                category === '' ? 'border-neon-green bg-neon-green text-black' : 'border-neon-green/30 text-neon-green'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setCategory('robot-cafe')}
              className={`px-4 py-2 border ${
                category === 'robot-cafe' ? 'border-neon-green bg-neon-green text-black' : 'border-neon-green/30 text-neon-green'
              }`}
            >
              Robots Café
            </button>
            <button
              onClick={() => setCategory('accessories')}
              className={`px-4 py-2 border ${
                category === 'accessories' ? 'border-neon-green bg-neon-green text-black' : 'border-neon-green/30 text-neon-green'
              }`}
            >
              Accessoires
            </button>
          </div>

          {loading ? (
            <p className="text-center text-neon-green">Chargement...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product, index) => (
                <motion.div
                  key={product._id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-dark-card border border-neon-green/30 p-6 hover:border-neon-green transition-all"
                >
                  {product.images && product.images.length > 0 && (
                    <div className="w-full h-64 bg-dark-bg mb-4 overflow-hidden">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <h2 className="text-2xl font-bold text-neon-green mb-2">{product.name}</h2>
                  <p className="text-gray-400 mb-4 line-clamp-3">{product.description}</p>
                  <div className="mb-4">
                    <p className="text-xl font-bold text-neon-green">€{product.price.toFixed(2)}</p>
                    {product.rentalPrice && (
                      <p className="text-sm text-gray-400">
                        Location: €{product.rentalPrice.monthly?.toFixed(2)}/mois
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/products/${product._id}`}
                    className="block w-full text-center py-2 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition"
                  >
                    Voir détails
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}

