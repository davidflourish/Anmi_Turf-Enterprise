import { useState, useEffect, useRef } from 'react';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, Leaf, Users, Clock, ChevronDown, X } from 'lucide-react';
import { useRouter } from './Router';

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const videoRef = useRef(null);
  const { navigateTo } = useRouter();

  const heroSlides = [
    {
      title: "Transform Your Outdoor Dreams",
      subtitle: "Into Living Masterpieces",
      description: "Award-winning landscape design and installation that creates extraordinary outdoor spaces where luxury meets nature.",
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      cta: "Design My Space",
      ctaAction: () => navigateTo('services')
    },
    {
      title: "Sustainable Luxury",
      subtitle: "Eco-Conscious Excellence",
      description: "Creating breathtaking landscapes that harmonize environmental responsibility with uncompromising beauty and sophistication.",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      cta: "Explore Sustainability",
      ctaAction: () => navigateTo('about')
    },
    {
      title: "Expert Craftsmanship",
      subtitle: "25+ Years of Excellence",
      description: "From concept to completion, our master craftsmen deliver precision landscapes that exceed expectations and stand the test of time.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
      cta: "View Our Work",
      ctaAction: () => navigateTo('portfolio')
    }
  ];

  const stats = [
    { icon: Award, number: "500+", label: "Projects Completed", desc: "Luxury installations" },
    { icon: Users, number: "98%", label: "Client Satisfaction", desc: "5-star reviews" },
    { icon: Leaf, number: "25+", label: "Years Experience", desc: "Industry expertise" },
    { icon: Clock, number: "30", label: "Day Guarantee", desc: "Quality assurance" }
  ];

  const landscapeVideoUrl = "https://player.vimeo.com/external/434045526.sd.mp4?s=c27eecc69a27dbc4ff2b87d38afc35f1a9e7c02d&profile_id=139&oauth2_token_id=57447761";

  useEffect(() => {
    if (!isVideoPlaying) {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      }, 6000);
      return () => clearInterval(timer);
    }
  }, [isVideoPlaying]);

  const handleWatchShowcase = () => {
    setIsVideoPlaying(true);
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleVideoEnd = () => {
    setIsVideoPlaying(false);
  };

  const handleCloseVideo = () => {
    setIsVideoPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const currentSlideData = heroSlides[currentSlide];

  return (
    <section className="relative min-h-screen overflow-hidden py-20 sm:py-28 lg:py-36">
      {/* Background Slideshow */}
      <div className="absolute inset-0">
        {!isVideoPlaying ? (
          <>
            {heroSlides.map((slide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ 
                  opacity: index === currentSlide ? 1 : 0,
                  scale: index === currentSlide ? 1 : 1.1
                }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <ImageWithFallback
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/20"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
              </motion.div>
            ))}
          </>
        ) : (
          <div className="absolute inset-0 bg-black">
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              onEnded={handleVideoEnd}
              playsInline
              muted
            >
              <source src={landscapeVideoUrl} type="video/mp4" />
              <source src="https://sample-videos.com/zip/10/mp4/720/mp4-SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>
          </div>
        )}
      </div>

      {/* Video Close Button */}
      {isVideoPlaying && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          onClick={handleCloseVideo}
          className="absolute top-6 right-6 z-30 w-10 h-10 sm:w-12 sm:h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
          aria-label="Close Video"
        >
          <X className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.button>
      )}

      {/* Floating Particles Effect */}
      {!isVideoPlaying && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-400/20 rounded-full"
              animate={{
                y: [-20, -100],
                x: [0, Math.random() * 100 - 50],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: '100%',
              }}
            />
          ))}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-8 items-center w-full min-h-[calc(100vh-8rem)] sm:min-h-[calc(100vh-9rem)]">
          {/* Left Content */}
          <div className="lg:col-span-7 text-white space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center bg-emerald-600/20 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 border border-emerald-400/30">
                <Award className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3 text-emerald-400" />
                <span className="font-semibold text-emerald-200 text-sm sm:text-base">Award-Winning Landscape Design</span>
              </div>
              
              <div className="space-y-4">
                {!isVideoPlaying && (
                  <>
                    <motion.h1 
                      key={currentSlide}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.1 }}
                      className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                    >
                      <span className="block">{currentSlideData.title}</span>
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mt-1 sm:mt-2">
                        {currentSlideData.subtitle}
                      </span>
                    </motion.h1>
                    
                    <motion.p 
                      key={`desc-${currentSlide}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl"
                    >
                      {currentSlideData.description}
                    </motion.p>
                  </>
                )}

                {isVideoPlaying && (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-4"
                  >
                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                      <span className="block">Experience</span>
                      <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300 mt-1 sm:mt-2">
                        Our Process
                      </span>
                    </h1>
                    <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
                      Watch how we transform ordinary spaces into extraordinary landscapes through expert craftsmanship and innovative design.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-4"
            >
              <Button 
                size="lg" 
                onClick={() => !isVideoPlaying ? currentSlideData.ctaAction() : navigateTo('contact')}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white shadow-2xl hover:shadow-emerald-500/25 transition-all duration-300 transform hover:scale-105 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg group flex items-center justify-center"
              >
                <Leaf className="w-5 h-5 sm:w-6 sm:h-6 mr-2 sm:mr-3" />
                {!isVideoPlaying ? currentSlideData.cta : "Start Your Project"}
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handleWatchShowcase}
                disabled={isVideoPlaying}
                className="border-white/30 text-white hover:bg-white hover:text-gray-900 backdrop-blur-sm px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg group flex items-center justify-center disabled:opacity-50"
              >
                <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 sm:mr-3" />
                {isVideoPlaying ? "Playing..." : "Watch Showcase"}
              </Button>
            </motion.div>

            {/* Stats */}
            {!isVideoPlaying && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-8"
              >
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300"
                  >
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-emerald-400 to-teal-400 rounded-xl flex items-center justify-center mx-auto mb-2 sm:mb-3">
                      <stat.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-emerald-400 mb-1">{stat.number}</div>
                    <div className="text-sm sm:text-base font-medium text-white mb-1">{stat.label}</div>
                    <div className="text-xs sm:text-sm text-gray-300">{stat.desc}</div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </div>

          {/* Right Content - Achievement Cards */}
          {!isVideoPlaying && (
            <div className="lg:col-span-5 relative hidden lg:block">
              <motion.div
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="space-y-6"
              >
                {/* Achievement Card 1 */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-300 border border-white/20"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center">
                      <Award className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg">Design Excellence</h3>
                      <p className="text-gray-600 text-sm sm:text-base">National Landscape Awards Winner</p>
                      <div className="flex items-center mt-2 space-x-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div key={i} className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-yellow-400 rounded-full"></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Achievement Card 2 */}
                <motion.div
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                  className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-300 border border-white/20 ml-8 sm:ml-12"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center">
                      <Users className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg">Client Satisfaction</h3>
                      <p className="text-gray-600 text-sm sm:text-base">500+ Happy Homeowners</p>
                      <div className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded-full text-xs sm:text-sm font-medium mt-2 inline-block">
                        98% Satisfaction Rate
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Achievement Card 3 */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-8 transform hover:scale-105 transition-all duration-300 border border-white/20"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center">
                      <Leaf className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-base sm:text-lg">Eco-Friendly Focus</h3>
                      <p className="text-gray-600 text-sm sm:text-base">Sustainable Design Leaders</p>
                      <div className="text-xs sm:text-sm text-gray-500 mt-2">
                        100% Native Plant Specialists
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      {/* Slide Indicators */}
      {!isVideoPlaying && (
        <div className="absolute bottom-24 sm:bottom-32 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-500 ${
                index === currentSlide 
                  ? 'w-10 sm:w-12 h-2 sm:h-3 bg-emerald-400 rounded-full' 
                  : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      {!isVideoPlaying && (
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 text-white/80 flex flex-col items-center space-y-1 sm:space-y-2 z-20"
        >
          <span className="text-xs sm:text-sm font-medium">Explore Excellence</span>
          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.div>
      )}
    </section>
  );
}
