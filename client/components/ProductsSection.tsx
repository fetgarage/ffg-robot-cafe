'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import { useLanguage } from '@/contexts/LanguageContext'
import Link from 'next/link'
import { FiArrowRight } from 'react-icons/fi'
import { motion } from 'framer-motion'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

interface Product {
  _id: string
  name: string
  description: string
  shortDescription?: string
  price: number
  images: string[]
  category: string
}

export default function ProductsSection() {
  const { t, language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API_URL}/products?featured=true&lang=${language}`)
      if (response.data.success) {
        setProducts(response.data.data.slice(0, 3))
      }
    } catch (error) {
      console.error('Erreur chargement produits:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-neon-green">Chargement...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-4 bg-dark-surface">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center text-neon-green mb-12"
        >
          {t('products.title')}
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-dark-card border border-neon-green/30 p-6 hover:border-neon-green transition-all group"
            >
              {product.images && product.images.length > 0 && (
                <div className="w-full h-48 bg-dark-bg mb-4 flex items-center justify-center overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                  />
                </div>
              )}
              <h3 className="text-xl font-bold text-neon-green mb-2">{product.name}</h3>
              <p className="text-gray-400 mb-4 text-sm line-clamp-2">
                {product.shortDescription || product.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-neon-green">€{product.price.toFixed(2)}</span>
                <Link
                  href={`/products/${product._id}`}
                  className="flex items-center space-x-1 text-neon-green hover:text-neon-green-dark transition"
                >
                  <span className="text-sm">{t('products.view')}</span>
                  <FiArrowRight />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/products"
            className="inline-flex items-center space-x-2 px-6 py-3 border border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition"
          >
            <span>Voir tous les produits</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  )
}

