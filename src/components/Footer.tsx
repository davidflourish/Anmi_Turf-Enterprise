import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useRouter } from './Router';
import { 
  Leaf, 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Award,
  Send,
  ArrowRight,
  Clock,
  Shield,
  Heart
} from 'lucide-react';

export function Footer() {
  const { navigateTo } = useRouter();

  const quickLinks = [
    { name: 'Home', page: 'home' as const },
    { name: 'About Us', page: 'about' as const },
    { name: 'Services', page: 'services' as const },
    { name: 'Portfolio', page: 'portfolio' as const },
    { name: 'Process', page: 'process' as const },
    { name: 'Testimonials', page: 'testimonials' as const },
    { name: 'Contact', page: 'contact' as const }
  ];

  const services = [
    { name: 'Landscape Design', page: 'services' as const },
    { name: 'Garden Installation', page: 'services' as const },
    { name: 'Hardscape Construction', page: 'services' as const },
    { name: 'Irrigation Systems', page: 'services' as const },
    { name: 'Outdoor Lighting', page: 'services' as const },
    { name: 'Maintenance Services', page: 'services' as const }
  ];

  const certifications = [
    'Licensed Landscape Contractor',
    'Certified Sustainable Designer',
    'Native Plant Society Member',
    'Water-Wise Design Certified'
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];

  const awards = [
    '2023 Landscape Excellence Award',
    '2023 Sustainable Design Recognition', 
    '2022 Best Residential Project',
    '2022 Client Satisfaction Award'
  ];

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-emerald-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M50 50c0-13.807-11.193-25-25-25s-25 11.193-25 25 11.193 25 25 25 25-11.193 25-25zm25 0c0 13.807 11.193 25 25 25s25-11.193 25-25-11.193-25-25-25-25 11.193-25 25z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-16 border-b border-gray-700/50"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div>
                <h3 className="text-3xl font-bold mb-4">Stay Inspired</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Get landscape design tips, seasonal care advice, and project inspiration 
                  delivered to your inbox monthly.
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-semibold">Free Seasonal Care Guide</p>
                  <p className="text-sm text-gray-400">When you subscribe today</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="flex gap-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 h-12 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                />
                <Button className="bg-emerald-600 hover:bg-emerald-700 h-12 px-6">
                  <Send className="w-4 h-4 mr-2" />
                  Subscribe
                </Button>
              </div>
              <p className="text-sm text-gray-400">
                Join 5,000+ homeowners. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Company Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Logo */}
              <div 
                className="flex items-center space-x-3 cursor-pointer"
                onClick={() => navigateTo('home')}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-600 via-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-2xl">
                  <Leaf className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Anmi_Turf Enterprise</h2>
                  <p className="text-emerald-400 font-medium">Luxury Landscapes</p>
                </div>
              </div>

              <p className="text-gray-300 leading-relaxed">
                For over 25 years, Anmi_Turf Enterprise has been creating extraordinary outdoor spaces 
                that harmonize luxury with nature. Our award-winning designs transform 
                properties into personal sanctuaries of beauty and tranquility.
              </p>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">123 Landscape Drive, Beverly Hills, CA 90210</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">hello@Anmi_Turflandscapes.com</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-emerald-400" />
                  <span className="text-gray-300">Mon-Fri 8AM-6PM, Sat 9AM-4PM</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-colors duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="font-bold text-lg text-white">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => navigateTo(link.page)}
                      className="text-gray-300 hover:text-emerald-400 transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      <span className="group-hover:translate-x-2 transition-transform duration-300">
                        {link.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Services */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="font-bold text-lg text-white">Our Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.name}>
                    <button
                      onClick={() => navigateTo(service.page)}
                      className="text-gray-300 hover:text-emerald-400 transition-colors duration-300 flex items-center group"
                    >
                      <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
                      <span className="group-hover:translate-x-2 transition-transform duration-300">
                        {service.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Awards & Certifications */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h4 className="font-bold text-lg text-white">Recognition</h4>
              
              {/* Recent Awards */}
              <div className="space-y-3">
                <h5 className="font-semibold text-emerald-400 flex items-center">
                  <Award className="w-4 h-4 mr-2" />
                  Recent Awards
                </h5>
                <ul className="space-y-2">
                  {awards.map((award) => (
                    <li key={award} className="text-sm text-gray-300">
                      • {award}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h5 className="font-semibold text-emerald-400 flex items-center">
                  <Shield className="w-4 h-4 mr-2" />
                  Certifications
                </h5>
                <ul className="space-y-2">
                  {certifications.map((cert) => (
                    <li key={cert} className="text-sm text-gray-300">
                      • {cert}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Trust Badges */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-400/30">
                    Licensed & Insured
                  </Badge>
                  <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-400/30">
                    25+ Years
                  </Badge>
                  <Badge className="bg-emerald-600/20 text-emerald-400 border-emerald-400/30">
                    500+ Projects
                  </Badge>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="py-8 border-t border-gray-700/50"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <p>&copy; 2024 Anmi_Turf Enterprise Landscape Design. All rights reserved.</p>
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-gray-400">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500" />
              <span>from Flourish_tech</span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}