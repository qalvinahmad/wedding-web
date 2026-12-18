'use client'
import { AnimatePresence, m } from 'framer-motion'
import { MOUNT_ALL_EVENT } from '@/lib/sections'
import { useEffect, useState, type CSSProperties } from 'react'

const navigationItems = [
  { href: '#home', label: 'Home', description: 'Welcome to our wedding' },
  { href: '#love-story', label: 'Our Story', description: 'How we met and fell in love' },
  { href: '#gallery', label: 'Gallery', description: 'Beautiful moments together' },
  { href: '#dresscode', label: 'Dresscode', description: 'What to wear' },
  { href: '#acara', label: 'Acara', description: 'Wedding ceremony details' },
]

/** Custom properties for the CSS `.enter` animation (app/globals.css): starts before hydration. */
const enterStyle = (y: number, delay: number) =>
  ({ '--enter-y': `${y}px`, '--enter-delay': `${delay}s` }) as CSSProperties

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMenuOpen(false)
    
    // Mount every lazily loaded section first so the target's position is final,
    // then smooth scroll to it.
    window.dispatchEvent(new Event(MOUNT_ALL_EVENT))
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }, 400)
  }
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY
      setScrolled(offset > 50)
      
      // Update active section based on scroll position
      const sections = navigationItems.map(item => item.href.replace('#', ''))
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])
  

  const mobileMenuVariants = {
    open: { opacity: 1, height: 'auto' },
    closed: { opacity: 0, height: 0 },
  }

  return (
    <header
      className={`enter fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-[#F8F5F2]/95 backdrop-blur-xl shadow-2xl border-b border-[#C49A6C]/20' 
          : 'bg-gradient-to-r from-[#F8F5F2]/80 via-[#F8F5F2]/85 to-[#F8F5F2]/80 backdrop-blur-md'
      }`}
      style={enterStyle(-100, 0)}
    >
      {/* Elegant top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C49A6C] to-transparent opacity-60" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-48 xl:px-48">
        <div className="flex items-center justify-between h-20 lg:h-24">
          
          {/* Luxury Logo */}
          <m.div 
            className="flex items-center space-x-4"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            <div className="relative">
   
              <div className="absolute inset-0 rounded-full border-2 border-[#C49A6C]/30 animate-pulse" />
            </div>
            
            <div className="flex flex-col">
              <span
                className="enter font-lucy-rose text-2xl lg:text-3xl font-normal bg-gradient-to-r from-[#C49A6C] via-[#B8885F] to-[#5B4B49] bg-clip-text text-transparent"
                style={enterStyle(10, 0.3)}
              >
                Nafa & Ali
              </span>
              <span
                className="enter font-cormorant text-xs lg:text-sm text-[#5B4B49] font-medium tracking-wider"
                style={enterStyle(5, 0.4)}
              >
                Ahad, 27 JULI 2025
              </span>
            </div>
          </m.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigationItems.map((item, index) => (
              <div
                key={item.href}
                className="enter relative group"
                style={enterStyle(-20, index * 0.1 + 0.5)}
              >
                <m.a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.href)}
className="relative px-6 py-3 rounded-2xl transition-all duration-300 cursor-pointer font-poppins font-medium text-[#5B4B49]"

                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center space-x-2 relative z-10">

                    <span className="text-sm">{item.label}</span>
                  </span>
                  
                  {/* Active indicator */}
                  {activeSection === item.href.replace('#', '') && (
                    <m.div
                      className="absolute -bottom-1 left-1/2 w-8 h-1 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full shadow-sm"
                      layoutId="activeIndicator"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      style={{ x: '-50%' }}
                    />
                  )}
                  
                  {/* Hover tooltip
                  <m.div
                    className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    initial={{ y: 10 }}
                    whileHover={{ y: 0 }}
                  > */}
{/* 
                  </m.div> */}
                </m.a>
              </div>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <m.button
            type="button"
            className="lg:hidden relative p-2"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <div className="w-8 h-8 flex flex-col justify-center items-center space-y-1">
              <m.span 
                className="block w-6 h-0.5 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full"
                animate={isMenuOpen ? { rotate: 45, y: 6, scaleX: 1.2 } : { rotate: 0, y: 0, scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
              <m.span 
                className="block w-5 h-0.5 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full"
                animate={isMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
              <m.span 
                className="block w-6 h-0.5 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full"
                animate={isMenuOpen ? { rotate: -45, y: -6, scaleX: 1.2 } : { rotate: 0, y: 0, scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </m.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <m.div
              className="lg:hidden overflow-hidden"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {/* Elegant divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-[#C49A6C]/50 to-transparent my-4" />
              
              <m.nav 
                className="pb-6 space-y-3"
                variants={mobileMenuVariants}
              >
                {navigationItems.map((item) => (
                  <m.a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleClick(e, item.href)}
                    // variants={mobileItemVariants}
                    className={`
                      flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 font-poppins font-medium
                      ${activeSection === item.href.replace('#', '') 
                        ? 'text-[#5B4B49] bg-gradient-to-r from-[#C49A6C]/20 to-[#B8885F]/20 border-l-4 border-[#C49A6C] shadow-md' 
                        : 'text-[#5B4B49] hover:text-[#C49A6C] hover:bg-gradient-to-r hover:from-[#C49A6C]/10 hover:to-[#B8885F]/10'
                      }
                    `}
                    whileTap={{ scale: 0.98 }}
                  >

          
                    {activeSection === item.href.replace('#', '') && (
                      <m.div
                        className="w-2 h-2 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 }}
                      />
                    )}
                  </m.a>
                ))}
              </m.nav>
              
              {/* Mobile decorative element */}
              <div className="flex justify-center pb-4">
                <div className="flex space-x-2">
                  {[...Array(3)].map((_, i) => (
                    <m.div
                      key={i}
                      className="w-2 h-2 bg-gradient-to-r from-[#C49A6C] to-[#B8885F] rounded-full"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                    />
                  ))}
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Elegant bottom shadow */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C49A6C]/30 to-transparent" />
    </header>
  )
}
