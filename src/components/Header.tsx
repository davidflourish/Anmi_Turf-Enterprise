import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Menu, X, Leaf, Phone, Calculator } from 'lucide-react';
import { motion } from 'framer-motion';
import { useRouter } from './Router';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { currentPage, navigateTo } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    { name: 'Home', page: 'home' as const },
    { name: 'About', page: 'about' as const },
    { name: 'Services', page: 'services' as const },
    { name: 'Portfolio', page: 'portfolio' as const },
    { name: 'Process', page: 'process' as const },
    { name: 'Testimonials', page: 'testimonials' as const },
    { name: 'Contact', page: 'contact' as const }
  ];

  const handleNavigation = (page: typeof navigationItems[0]['page']) => {
    navigateTo(page);
    setIsMenuOpen(false);
  };

  const handleGetQuote = () => {
    navigateTo('contact');
    setIsMenuOpen(false);
  };

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/50 backdrop-blur-xl shadow-2xl border-b border-emerald-100/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-11 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            className="flex items-center space-x-3 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            onClick={() => navigateTo('home')}
          >
            <div className="relative">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-2xl group-hover:shadow-emerald-500/25 transition-shadow duration-300">
                <Leaf className="w-7 h-7 text-white" />
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
            <div>
              <h1 className={`text-2xl font-bold transition-colors duration-300 ${
                isScrolled ? 'text-gray-900' : 'text-white'
              }`}>
               Anmi_Turf Enterprise
              </h1>
              <p className={`text-sm font-medium transition-colors duration-300 ${
                isScrolled ? 'text-emerald-600' : 'text-emerald-200'
              }`}>
                Luxury Landscapes
              </p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item, index) => (
              <motion.button
                key={item.name}
                onClick={() => handleNavigation(item.page)}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={`relative font-medium transition-all duration-300 group ${
                  currentPage === item.page
                    ? (isScrolled ? 'text-emerald-600' : 'text-emerald-300')
                    : (isScrolled 
                        ? 'text-gray-700 hover:text-emerald-600' 
                        : 'text-white/90 hover:text-white')
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300 ${
                  currentPage === item.page ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </motion.button>
            ))}
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className={`transition-all duration-300 ${
                  isScrolled 
                    ? 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50' 
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                <Phone className="w-4 h-4 mr-2" />
                (555) 123-4567
              </Button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button 
                onClick={handleGetQuote}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105"
              >
                <Calculator className="w-4 h-4 mr-2" />
                Get Quote
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`transition-colors duration-300 ${
                isScrolled ? 'text-gray-700' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <motion.div 
          initial={false}
          animate={{ 
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-xl border-t border-emerald-100/50"
        >
          <div className="py-6 space-y-4">
            {navigationItems.map((item, index) => (
              <motion.button
                key={item.name}
                onClick={() => handleNavigation(item.page)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isMenuOpen ? 1 : 0, x: isMenuOpen ? 0 : -20 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                className={`block w-full text-left font-medium py-2 px-4 rounded-lg transition-colors ${
                  currentPage === item.page
                    ? 'text-emerald-600 bg-emerald-50'
                    : 'text-gray-700 hover:text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {item.name}
              </motion.button>
            ))}
            <div className="px-4 pt-4 space-y-3">
              <Button
                variant="outline"
                className="w-full justify-center border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              >
                <Phone className="w-4 h-4 mr-2" />
                (555) 123-4567
              </Button>
              <Button 
                onClick={handleGetQuote}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white"
              >
                <Calculator className="w-4 h-4 mr-2" />
                Get Quote
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.header>
  );
}