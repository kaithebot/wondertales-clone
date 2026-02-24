'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BookOpen, Menu, X, Star, Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/90 backdrop-blur-md shadow-lg dark:bg-gray-900/90' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="w-10 h-10 wonder-gradient rounded-xl flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              WonderTales
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300">
              Features
            </a>
            <a href="#stories" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300">
              Stories
            </a>
            <a href="#benefits" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300">
              Benefits
            </a>
            <a href="#blog" className="text-gray-700 hover:text-purple-600 transition-colors dark:text-gray-300">
              Blog
            </a>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="wonder-gradient text-white px-6 py-2 rounded-full font-semibold shadow-lg hover:shadow-xl transition-shadow"
            >
              Create Story
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: isMenuOpen ? 1 : 0,
            height: isMenuOpen ? 'auto' : 0
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden bg-white/95 backdrop-blur-md rounded-lg mt-2 dark:bg-gray-900/95"
        >
          <div className="py-4 space-y-2">
            <a href="#features" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg transition-colors dark:text-gray-300 dark:hover:bg-purple-900/20">
              Features
            </a>
            <a href="#stories" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg transition-colors dark:text-gray-300 dark:hover:bg-purple-900/20">
              Stories
            </a>
            <a href="#benefits" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg transition-colors dark:text-gray-300 dark:hover:bg-purple-900/20">
              Benefits
            </a>
            <a href="#blog" className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg transition-colors dark:text-gray-300 dark:hover:bg-purple-900/20">
              Blog
            </a>
            <div className="px-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full wonder-gradient text-white px-6 py-3 rounded-full font-semibold shadow-lg"
              >
                Create Story
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  )
}