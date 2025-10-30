'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import AdminAuthModal from '@/components/AdminAuthModal'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [showAdminModal, setShowAdminModal] = useState(false)

  // 🔹 Cek session login (API Google Cloud)
  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await fetch('/api/auth/session')
        if (!res.ok) {
          setUser(null)
          return
        }
        const data = await res.json()
        setUser(data.user || null)
      } catch (err) {
        console.error('Error checking session:', err)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    checkUser()
  }, [])

  // 🔹 Logout
  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
  }

  // 🔹 Loading
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-white to-blue-50">
        Loading...
      </div>
    )
  }

  // 🔹 Jika user login
  if (user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white to-blue-50">
        <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">✓</span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                PJE QC
              </span>
            </div>
            <div className="flex gap-6 items-center">
              <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition">
                Dashboard
              </Link>
              <button onClick={handleLogout} className="text-gray-600 hover:text-gray-900 transition">
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <div className="flex items-center justify-center min-h-screen pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
                {user.name || 'User'}
              </span>
              !
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Your quality control dashboard is ready. Manage, track, and analyze all your QC data in one place.
            </p>
            <Link
              href="/dashboard"
              className="inline-block bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3 rounded-lg hover:shadow-lg transition"
            >
              Go to Dashboard
            </Link>
          </motion.div>
        </div>
      </div>
    )
  }

  // 🔹 Jika belum login
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white text-gray-900">
      {/* === NAVBAR === */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-lg bg-white/80 border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">✓</span>
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              PJE Quality Control
            </span>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex gap-6 items-center">
            <Link href="#features" className="text-gray-600 hover:text-gray-900 transition">
              Features
            </Link>
            <Link href="#how-it-works" className="text-gray-600 hover:text-gray-900 transition">
              How It Works
            </Link>
            <Link href="/login" className="text-gray-600 hover:text-gray-900 transition">
              Login
            </Link>
            <button
              onClick={() => setShowAdminModal(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-lg hover:shadow-lg transition"
            >
              Get Started
            </button>
          </motion.div>
        </div>
      </nav>

      {/* === HERO === */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Quality Control,{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
              Simplified
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Manage, track, and analyze QC data with a modern, intuitive platform built for teams.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <button
              onClick={() => setShowAdminModal(true)}
              className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-8 py-3 rounded-lg hover:shadow-lg transition font-semibold"
            >
              Get Started
            </button>
            <Link
              href="/login"
              className="border-2 border-gray-300 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-50 transition font-semibold"
            >
              Sign In
            </Link>
          </div>
        </motion.div>
      </section>

      {/* === FEATURES === */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600 mb-12">
            Everything you need to manage quality control effectively
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📊', title: 'Real-Time Tracking', desc: 'Monitor QC data instantly with live updates' },
              { icon: '📈', title: 'Advanced Analytics', desc: 'Comprehensive reports and insights' },
              { icon: '📁', title: 'File Management', desc: 'Upload and organize QC documents' },
              { icon: '👥', title: 'Team Collaboration', desc: 'Work together seamlessly' },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-6 rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-lg transition"
              >
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                <p className="text-gray-600">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

{/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Get started in three simple steps</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { num: '1', title: 'Create Account', desc: 'Sign up and set up your admin account' },
              { num: '2', title: 'Add QC Records', desc: 'Start recording quality control data' },
              { num: '3', title: 'Analyze & Report', desc: 'Generate insights and reports' },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Ready to get started?</h2>
          <p className="text-xl text-blue-100 mb-8">Join teams using PJE Quality Control to streamline their QC process</p>
          <button
            onClick={() => setShowAdminModal(true)}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:shadow-lg transition font-semibold"
          >
            Get Started Now
          </button>
        </motion.div>
      </section>


      {/* === FOOTER === */}
      <footer className="bg-gray-900 text-gray-400 py-10 text-center">
        <p>&copy; 2025 PT. Prima Jaya Engineering. All rights reserved.</p>
      </footer>

      {/* === MODAL === */}
      {showAdminModal && <AdminAuthModal isOpen={showAdminModal} onClose={() => setShowAdminModal(false)} />}
    </div>
  )
}
