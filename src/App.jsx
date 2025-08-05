import React, { useRef,useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { throttle } from 'lodash'; // Import throttle from lodash
import { 
  Phone, 
  Instagram, 
  ExternalLink, 
  Play, 
  Palette, 
  Video, 
  Box,
  Mail,
  Download,
  Star,
  Award,
  Users,
  Eye,
  ArrowRight,
  Zap,
  Camera,
  Monitor,
  Layers,
  Sparkles,
  Code,
  Brush,
  Film,
  Globe,
  Heart,
  Coffee,
  Mouse,
  Headphones
} from 'lucide-react';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [selectedProject, setSelectedProject] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);


  // Memoized mouse position handler to prevent unnecessary re-renders
  // const handleMouseMove = useCallback((e) => {
  //   setMousePosition({ x: e.clientX, y: e.clientY });
  // }, []);
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  // useEffect(() => {
  //   window.addEventListener('mousemove', handleMouseMove);
  //   return () => window.removeEventListener('mousemove', handleMouseMove);
  // }, [handleMouseMove]);
  // Memoized animation variants to prevent recreation on every render
  const loaderVariants = useMemo(() => ({
    initial: { opacity: 1 },
    exit: { opacity: 0, transition: { duration: 0.5 } }
  }), []);

  const floatingShapeVariants = useMemo(() => ({
    animate: (i) => ({
      y: [0, -200, 0],
      x: [0, Math.random() * 100 - 50, 0],
      opacity: [0, 1, 0],
      scale: [0, Math.random() * 0.8 + 0.2, 0],
      rotate: [0, 360],
      transition: {
        duration: Math.random() * 4 + 3,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: "easeInOut"
      }
    })
  }), []);

  const ringVariants = useMemo(() => ({
    animate: (i) => ({
      rotate: 360,
      scale: [1, 1.1, 1],
      transition: {
        rotate: { duration: 10 + i * 2, repeat: Infinity, ease: "linear" },
        scale: { duration: 3, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }
      }
    })
  }), []);

  const logoVariants = useMemo(() => ({
    animate: {
      rotate: 360,
      scale: [1, 1.2, 1],
      transition: {
        rotate: { duration: 3, repeat: Infinity, ease: "linear" },
        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }
    }
  }), []);

  const centerLogoVariants = useMemo(() => ({
    animate: {
      scale: [1, 1.3, 1],
      rotate: [0, 180, 360],
      transition: {
        scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6, repeat: Infinity, ease: "linear" }
      }
    }
  }), []);

  const orbitingVariants = useMemo(() => ({
    animate: (i) => ({
      rotate: 360,
      x: Math.cos((i * Math.PI) / 2) * 45,
      y: Math.sin((i * Math.PI) / 2) * 45,
      transition: {
        duration: 8,
        repeat: Infinity,
        ease: "linear",
        delay: i * 0.5
      }
    })
  }), []);

  const titleVariants = useMemo(() => ({
    animate: {
      opacity: [0.5, 1, 0.5],
      scale: [1, 1.05, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const progressVariants = useMemo(() => ({
    animate: {
      width: "300px",
      transition: { delay: 1, duration: 2.5, ease: "easeInOut" }
    }
  }), []);

  const shimmerVariants = useMemo(() => ({
    animate: {
      x: ['-100%', '100%'],
      transition: { duration: 1, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const navVariants = useMemo(() => ({
    initial: { y: -100, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 0.5, duration: 0.8 } }
  }), []);

  const logoHoverVariants = useMemo(() => ({
    hover: { scale: 1.05, rotate: 2, transition: { duration: 0.3 } }
  }), []);

  const logoRotateVariants = useMemo(() => ({
    animate: {
      rotate: 360,
      transition: { duration: 20, repeat: Infinity, ease: "linear" }
    }
  }), []);

  const logoScaleVariants = useMemo(() => ({
    animate: {
      scale: [1, 1.2, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const navButtonVariants = useMemo(() => ({
    hover: { scale: 1.1, y: -2, transition: { duration: 0.2 } },
    tap: { scale: 0.95, transition: { duration: 0.1 } }
  }), []);

  

  const backgroundVariants = useMemo(() => ({
    animate: {
      background: [
        "radial-gradient(circle at 20% 50%, rgba(168, 85, 247, 0.15) 0%, transparent 50%)",
        "radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.15) 0%, transparent 50%)",
        "radial-gradient(circle at 40% 80%, rgba(147, 51, 234, 0.15) 0%, transparent 50%)",
        "radial-gradient(circle at 60% 30%, rgba(236, 72, 153, 0.15) 0%, transparent 50%)"
      ],
      transition: { duration: 8, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const profileVariants = useMemo(() => ({
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: { scale: 1, rotate: 0, opacity: 1, transition: { delay: 0.5, duration: 1, type: "spring" } },
    hover: { scale: 1.1, rotate: 5, transition: { duration: 0.3 } }
  }), []);

  const badgeVariants = useMemo(() => ({
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { delay: 0.3, type: "spring" } },
    hover: { scale: 1.05, transition: { duration: 0.2 } }
  }), []);

  const sparkleRotateVariants = useMemo(() => ({
    animate: {
      rotate: 360,
      transition: { duration: 3, repeat: Infinity, ease: "linear" }
    }
  }), []);

  const sparkleScaleVariants = useMemo(() => ({
    animate: {
      scale: [1, 1.2, 1],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const headingVariants = useMemo(() => ({
    initial: { scale: 0.5, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { delay: 0.4, duration: 0.8, type: "spring" } }
  }), []);

  const gradientTextVariants = useMemo(() => ({
    animate: {
      backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      transition: { duration: 5, repeat: Infinity, ease: "linear" }
    }
  }), []);

  const subtitleVariants = useMemo(() => ({
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 0.6, duration: 0.8 } }
  }), []);

  const typewriterVariants = useMemo(() => ({
    initial: { width: 0 },
    animate: { width: "auto", transition: { delay: 1, duration: 2 } }
  }), []);

  const buttonVariants = useMemo(() => ({
    initial: { y: 30, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { delay: 0.8, duration: 0.8 } },
    hover: { 
      scale: 1.05, 
      boxShadow: "0 25px 50px rgba(168, 85, 247, 0.5)",
      y: -3,
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95, transition: { duration: 0.1 } }
  }), []);

  const arrowVariants = useMemo(() => ({
    animate: {
      x: [0, 5, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const quoteVariants = useMemo(() => ({
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { delay: 1.2, duration: 0.8 } }
  }), []);

  const quoteGradientVariants = useMemo(() => ({
    animate: {
      background: [
        "linear-gradient(45deg, #a855f7, #3b82f6)",
        "linear-gradient(45deg, #3b82f6, #ec4899)",
        "linear-gradient(45deg, #ec4899, #10b981)",
        "linear-gradient(45deg, #10b981, #a855f7)"
      ],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const quoteDecoVariants = useMemo(() => ({
    animate: {
      rotate: [0, 10, 0],
      transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const floatingElementVariants = useMemo(() => ({
    initial: { scale: 0, rotate: -180, opacity: 0 },
    animate: (i) => ({
      scale: 1, 
      rotate: 0, 
      opacity: 1,
      y: [0, -20, 0],
      rotate: [0, 15, 0],
      transition: { 
        scale: { delay: i * 0.2, duration: 1, type: "spring" },
        y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut" },
        rotate: { duration: 6 + i, repeat: Infinity, ease: "easeInOut" }
      }
    })
  }), []);

  const scrollVariants = useMemo(() => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { delay: 2, duration: 0.8 } }
  }), []);

  const scrollIndicatorVariants = useMemo(() => ({
    animate: {
      y: [0, 10, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  const scrollDotVariants = useMemo(() => ({
    animate: {
      y: [0, 12, 0],
      transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
    }
  }), []);

  // Enhanced Loader with optimized animations
  const Loader = () => (
    <motion.div 
      variants={loaderVariants}
      initial="initial"
      exit="exit"
      className="fixed inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center z-50 overflow-hidden"
    >
      {/* Animated background with floating shapes */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            custom={i}
            variants={floatingShapeVariants}
            animate="animate"
            initial={{ 
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
              scale: 0,
              rotate: 0
            }}
          >
            {i % 3 === 0 && <Palette className="w-6 h-6 text-purple-400/30" />}
            {i % 3 === 1 && <Video className="w-5 h-5 text-blue-400/30" />}
            {i % 3 === 2 && <Sparkles className="w-4 h-4 text-pink-400/30" />}
          </motion.div>
        ))}
      </div>

      {/* Animated rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-white/10 rounded-full"
            style={{
              width: (i + 1) * 100,
              height: (i + 1) * 100,
            }}
            custom={i}
            variants={ringVariants}
            animate="animate"
          />
        ))}
      </div>
      
      <div className="text-center relative z-10">
        {/* Main loader logo */}
        <motion.div className="relative mb-8">
          <motion.div
            variants={logoVariants}
            animate="animate"
            className="w-40 h-40 relative mx-auto"
          >
            {/* Outer ring */}
            <div className="absolute inset-0 border-4 border-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full p-2">
              <div className="w-full h-full bg-gradient-to-br from-purple-900 to-blue-900 rounded-full flex items-center justify-center relative overflow-hidden">
                {/* Inner animated elements */}
                <motion.div
                  variants={sparkleRotateVariants}
                  animate="animate"
                  className="absolute inset-4 border-2 border-white/20 rounded-full"
                />
                
                {/* Center logo */}
                <motion.div
                  variants={centerLogoVariants}
                  animate="animate"
                  className="relative z-10"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-white to-purple-200 rounded-2xl flex items-center justify-center text-purple-900 font-bold text-2xl">
                    KP
                  </div>
                </motion.div>

                {/* Orbiting elements */}
                {[Palette, Video, Camera, Code].map((Icon, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-8 h-8 bg-white/10 rounded-full flex items-center justify-center"
                    style={{
                      top: '50%',
                      left: '50%',
                      transformOrigin: '0 0',
                    }}
                    custom={i}
                    variants={orbitingVariants}
                    animate="animate"
                  >
                    <Icon className="w-4 h-4 text-white" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
        
        <motion.h2
          variants={titleVariants}
          animate="animate"
          className="text-5xl font-bold text-white mb-4"
        >
          KETAN PATEL
        </motion.h2>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-purple-200 text-xl mb-6"
        >
          Creative Designer & Video Editor
        </motion.p>

        {/* Loading text animation */}
        <motion.div className="flex items-center justify-center gap-2 mb-6">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0 }}
            className="w-2 h-2 bg-purple-400 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
            className="w-2 h-2 bg-pink-400 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
            className="w-2 h-2 bg-blue-400 rounded-full"
          />
        </motion.div>
        
        <motion.div
          variants={progressVariants}
          initial={{ width: 0 }}
          animate="animate"
          className="h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full mx-auto relative overflow-hidden"
        >
          <motion.div
            variants={shimmerVariants}
            animate="animate"
            className="absolute inset-0 bg-white/30 w-1/3 rounded-full"
          />
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="text-purple-300 mt-4 text-sm"
        >
          Loading creativity...
        </motion.p>
      </div>
    </motion.div>
  );

  // Enhanced Navigation with optimized animations
// Enhanced Navigation with transparent desktop nav and mobile sidebar
const NavBar = () => {
  // Mobile menu variants
  const mobileMenuVariants = useMemo(() => ({
    initial: { x: '100%', opacity: 0 },
    animate: { x: 0, opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
    exit: { x: '100%', opacity: 0, transition: { duration: 0.3, ease: "easeIn" } }
  }), []);

  const mobileMenuItemVariants = useMemo(() => ({
    initial: { x: 50, opacity: 0 },
    animate: (i) => ({ 
      x: 0, 
      opacity: 1, 
      transition: { delay: i * 0.1, duration: 0.3 } 
    }),
    exit: { x: 50, opacity: 0, transition: { duration: 0.2 } }
  }), []);

  const hamburgerVariants = useMemo(() => ({
    closed: {
      rotate: 0,
      transition: { duration: 0.3 }
    },
    open: {
      rotate: 45,
      transition: { duration: 0.3 }
    }
  }), []);

  const hamburgerLineVariants = useMemo(() => ({
    closed: {
      opacity: 1,
      rotate: 0,
      y: 0,
      transition: { duration: 0.3 }
    },
    open: {
      opacity: 0,
      transition: { duration: 0.3 }
    }
  }), []);

  const hamburgerTopVariants = useMemo(() => ({
    closed: {
      rotate: 0,
      y: 0,
      transition: { duration: 0.3 }
    },
    open: {
      rotate: 45,
      y: 6,
      transition: { duration: 0.3 }
    }
  }), []);

  const hamburgerBottomVariants = useMemo(() => ({
    closed: {
      rotate: 0,
      y: 0,
      transition: { duration: 0.3 }
    },
    open: {
      rotate: -45,
      y: -6,
      transition: { duration: 0.3 }
    }
  }), []);

  const overlayVariants = useMemo(() => ({
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.3 } }
  }), []);

  return (
    <>
      <motion.nav
        variants={navVariants}
        initial="initial"
        animate="animate"
        className="fixed top-0 left-0 right-0 bg-transparent backdrop-blur-md z-40 px-6 py-4 border-b border-white/5"
        style={{
          background: 'rgba(0, 0, 0, 0.1)', // Very transparent background
        }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Enhanced Logo */}
          <motion.div
            variants={logoHoverVariants}
            whileHover="hover"
            className="flex items-center gap-3"
          >
            <motion.div
              variants={logoRotateVariants}
              animate="animate"
              className="w-10 h-10 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center relative overflow-hidden"
            >
              <motion.div
                variants={logoScaleVariants}
                animate="animate"
                className="absolute inset-0 bg-white/20 rounded-xl"
              />
              <span className="text-white font-bold text-lg relative z-10">K</span>
            </motion.div>
            <div>
              <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                KETAN PATEL
              </div>
              <div className="text-xs text-gray-400">Creative Designer</div>
            </div>
          </motion.div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {['home', 'about', 'skills', 'projects', 'contact'].map((item) => (
              <motion.button
                key={item}
                variants={navButtonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={() => setActiveSection(item)}
                className={`capitalize font-medium transition-all duration-300 relative group ${
                  activeSection === item 
                    ? 'text-purple-400' 
                    : 'text-white hover:text-purple-300'
                }`}
              >
                {item}
                {activeSection === item && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
                  />
                )}
                <motion.div
                  className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full opacity-0 group-hover:opacity-50 transition-opacity"
                />
              </motion.button>
            ))}
          </div>

          {/* Mobile menu button with animated hamburger */}
          <motion.button
            variants={navButtonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-8 h-8 flex flex-col justify-center items-center gap-1 relative z-50"
          >
            <motion.div
              variants={hamburgerTopVariants}
              animate={isMobileMenuOpen ? "open" : "closed"}
              className="w-5 h-0.5 bg-white rounded-full origin-center"
            />
            <motion.div
              variants={hamburgerLineVariants}
              animate={isMobileMenuOpen ? "open" : "closed"}
              className="w-5 h-0.5 bg-white rounded-full"
            />
            <motion.div
              variants={hamburgerBottomVariants}
              animate={isMobileMenuOpen ? "open" : "closed"}
              className="w-5 h-0.5 bg-white rounded-full origin-center"
            />
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Overlay */}
            <motion.div
              variants={overlayVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              variants={mobileMenuVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="fixed top-0 right-0 h-full w-80 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 backdrop-blur-xl border-l border-white/10 z-50 md:hidden"
            >
              <div className="p-6 pt-20">
                {/* Mobile Logo */}
                <motion.div 
                  className="flex items-center gap-3 mb-12 pb-6 border-b border-white/10"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.3 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-xl">K</span>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">KETAN PATEL</div>
                    <div className="text-xs text-gray-400">Creative Designer</div>
                  </div>
                </motion.div>

                {/* Mobile Navigation Links */}
                <nav className="space-y-2">
                  {['home', 'about', 'skills', 'projects', 'contact'].map((item, index) => (
                    <motion.button
                      key={item}
                      custom={index}
                      variants={mobileMenuItemVariants}
                      initial="initial"
                      animate="animate"
                      exit="exit"
                      onClick={() => {
                        setActiveSection(item);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full text-left px-6 py-4 rounded-2xl transition-all duration-300 relative group ${
                        activeSection === item 
                          ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 border border-purple-500/30' 
                          : 'text-white hover:bg-white/5 hover:text-purple-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        {/* Icons for each section */}
                        <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                          {item === 'home' && <Sparkles className="w-4 h-4" />}
                          {item === 'about' && <Heart className="w-4 h-4" />}
                          {item === 'skills' && <Zap className="w-4 h-4" />}
                          {item === 'projects' && <Star className="w-4 h-4" />}
                          {item === 'contact' && <Mail className="w-4 h-4" />}
                        </div>
                        <div>
                          <div className="capitalize font-medium text-lg">{item}</div>
                          <div className="text-xs text-gray-400">
                            {item === 'home' && 'Welcome'}
                            {item === 'about' && 'My Story'}
                            {item === 'skills' && 'Expertise'}
                            {item === 'projects' && 'Portfolio'}
                            {item === 'contact' && 'Get in Touch'}
                          </div>
                        </div>
                      </div>
                      
                      {activeSection === item && (
                        <motion.div
                          layoutId="activeMobileTab"
                          className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-400 to-blue-400 rounded-r-full"
                        />
                      )}
                    </motion.button>
                  ))}
                </nav>

                {/* Social Links in Mobile */}
                <motion.div 
                  className="mt-12 pt-6 border-t border-white/10"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.3 }}
                >
                  <h4 className="text-white font-medium mb-4">Connect</h4>
                  <div className="flex gap-4">
                    {[
                      { icon: Instagram, color: "from-pink-500 to-purple-500", label: "Instagram" },
                      { icon: Globe, color: "from-blue-500 to-cyan-500", label: "Behance" },
                      { icon: Phone, color: "from-green-500 to-emerald-500", label: "Phone" }
                    ].map((social, index) => (
                      <motion.button
                        key={index}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center text-white shadow-lg`}
                        title={social.label}
                      >
                        <social.icon size={20} />
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* CTA Button in Mobile */}
                <motion.div 
                  className="mt-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.3 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center gap-3 shadow-2xl"
                  >
                    <Download size={20} />
                    Download CV
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

  // // Mouse follower component with optimized animation
  const MouseFollower = () => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const mouseRef = useRef({ x: 0, y: 0 });
  
    useEffect(() => {
      const handleMouseMove = throttle((e) => {
        mouseRef.current = { x: e.clientX, y: e.clientY };
        x.set(e.clientX - 8);
        y.set(e.clientY - 8);
      }, 100);
  
      window.addEventListener('mousemove', handleMouseMove);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        handleMouseMove.cancel();
      };
    }, [x, y]);
  
    return (
      <motion.div
        style={{ x, y }}
        className="fixed w-4 h-4 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full pointer-events-none z-50 mix-blend-difference"
        transition={{ type: 'spring', stiffness: 500, damping: 28 }}
      />
    );
  };





  // Enhanced Hero Section with optimized animations
  const HeroSection = () => (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Dynamic background */}
      <div className="absolute inset-0">
        <motion.div
          variants={backgroundVariants}
          animate="animate"
          className="absolute inset-0"
        />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.05)_1px,transparent_0)] bg-[length:50px_50px]"></div>
      </div>

      {/* Floating profile images */}
      <motion.div
        variants={profileVariants}
        initial="initial"
        animate="animate"
        whileHover="hover"
        className="absolute top-20 right-10 w-40 h-40 rounded-3xl overflow-hidden border-4 border-white/20 hidden lg:block group"
      >
        <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center relative">
          {/* Dummy profile image */}
          <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-blue-500 rounded-2xl flex items-center justify-center text-white text-4xl font-bold">
            KP
          </div>
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          />
        </div>
      </motion.div>

      {/* Main content */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center z-10 px-6 max-w-5xl"
      >
        {/* Badge */}
        <motion.div
          variants={badgeVariants}
          initial="initial"
          animate="animate"
          whileHover="hover"
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 text-purple-300 text-sm font-medium">
            <motion.div
              variants={sparkleRotateVariants}
              animate="animate"
            >
              <Sparkles className="w-4 h-4" />
            </motion.div>
            ✨ Creative Portfolio 2024
            <motion.div
              variants={sparkleScaleVariants}
              animate="animate"
              className="w-2 h-2 bg-green-400 rounded-full"
            />
          </span>
        </motion.div>

        {/* Main heading with enhanced animations */}
        <motion.h1
          variants={headingVariants}
          initial="initial"
          animate="animate"
          className="text-7xl md:text-9xl font-bold mb-8 relative"
        >
          <motion.span 
            className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent inline-block"
            variants={gradientTextVariants}
            animate="animate"
            style={{ backgroundSize: '200% 200%' }}
          >
            KETAN
          </motion.span>
          <br />
          <motion.span 
            className="text-white inline-block"
            whileHover={{ scale: 1.05, color: '#a855f7' }}
            transition={{ duration: 0.3 }}
          >
            PATEL
          </motion.span>
          
          {/* Decorative elements */}
          <motion.div
            variants={sparkleRotateVariants}
            animate="animate"
            className="absolute -top-8 -right-8 w-16 h-16 border-2 border-purple-400/30 rounded-full hidden lg:block"
          />
        </motion.h1>
        
        {/* Subtitle with typewriter effect */}
        <motion.div
          variants={subtitleVariants}
          initial="initial"
          animate="animate"
          className="mb-12"
        >
          <p className="text-2xl md:text-3xl text-gray-300 mb-4 font-light">
            Creative Graphic Designer & Video Editor
          </p>
          <motion.p
            variants={typewriterVariants}
            initial="initial"
            animate="animate"
            className="text-lg text-purple-300 overflow-hidden whitespace-nowrap mx-auto"
          >
            Bringing Ideas to Life Through Visual Storytelling ✨
          </motion.p>
        </motion.div>
        
        {/* Action buttons */}
        <motion.div
          variants={buttonVariants}
          initial="initial"
          animate="animate"
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
        >
          <motion.button
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="group bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-5 rounded-full font-semibold flex items-center gap-3 shadow-2xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <Eye size={24} />
            <span className="relative z-10">View Portfolio</span>
            <motion.div
              variants={arrowVariants}
              animate="animate"
            >
              <ArrowRight size={20} />
            </motion.div>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05, y: -3, borderColor: '#a855f7' }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="group border-2 border-purple-400 text-purple-400 px-10 py-5 rounded-full font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300 flex items-center gap-3 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-purple-400 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
            <Download size={24} className="relative z-10" />
            <span className="relative z-10">Download CV</span>
          </motion.button>
        </motion.div>

        {/* Quote */}
        <motion.div
          variants={quoteVariants}
          initial="initial"
          animate="animate"
          className="relative"
        >
          <motion.p
            variants={quoteGradientVariants}
            animate="animate"
            className="text-xl text-transparent bg-clip-text italic font-light"
          >
            "DESIGNING VISUALS, EDITING MOMENTS, CREATING IMPACT."
          </motion.p>
          
          {/* Decorative quotes */}
          <motion.div
            variants={quoteDecoVariants}
            animate="animate"
            className="absolute -left-8 -top-4 text-4xl text-purple-400/30"
          >
            "
          </motion.div>
          <motion.div
            variants={quoteDecoVariants}
            animate="animate"
            className="absolute -right-8 -bottom-4 text-4xl text-blue-400/30"
          >
            "
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Enhanced floating elements */}
      <div className="absolute inset-0 pointer-events-none">
        {[
          { Icon: Palette, position: "top-32 left-16", delay: 0, color: "text-purple-400/40" },
          { Icon: Video, position: "bottom-32 right-16", delay: 1, color: "text-blue-400/40" },
          { Icon: Camera, position: "top-1/2 left-32", delay: 2, color: "text-pink-400/40" },
          { Icon: Monitor, position: "top-1/3 right-32", delay: 3, color: "text-cyan-400/40" },
          { Icon: Code, position: "bottom-1/3 left-20", delay: 4, color: "text-green-400/40" },
          { Icon: Brush, position: "bottom-20 left-1/3", delay: 5, color: "text-yellow-400/40" }
        ].map(({ Icon, position, delay, color }, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={floatingElementVariants}
            initial="initial"
            animate="animate"
            className={`absolute ${position} ${color} hidden lg:block`}
          >
            <div className="relative group">
              <Icon size={50 + i * 5} />
              <motion.div
                animate={{ scale: [0, 1.5, 0], opacity: [0, 0.3, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                className="absolute inset-0 bg-current rounded-full blur-xl"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div
        variants={scrollVariants}
        initial="initial"
        animate="animate"
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          variants={scrollIndicatorVariants}
          animate="animate"
          className="flex flex-col items-center gap-2 text-white/60"
        >
          <span className="text-sm">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <motion.div
              variants={scrollDotVariants}
              animate="animate"
              className="w-1 h-3 bg-white/60 rounded-full mt-2"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );

  // Enhanced About Section with optimized animations
  const AboutSection = () => {
    const aboutVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const badgeVariants = useMemo(() => ({
      initial: { scale: 0 },
      animate: { scale: 1, transition: { delay: 0.2, type: "spring" } },
      hover: { scale: 1.05, transition: { duration: 0.2 } }
    }), []);

    const contentVariants = useMemo(() => ({
      initial: { opacity: 0, x: -50 },
      animate: { opacity: 1, x: 0, transition: { duration: 0.8 } }
    }), []);

    const imageVariants = useMemo(() => ({
      initial: { opacity: 0, x: 50 },
      animate: { opacity: 1, x: 0, transition: { duration: 0.8 } }
    }), []);

    const workspaceVariants = useMemo(() => ({
      hover: { scale: 1.03, rotate: 1, transition: { duration: 0.3 } }
    }), []);

    const floatingElementVariants = useMemo(() => ({
      animate: (i) => ({
        y: [0, -10, 0],
        rotate: [0, 360, 0],
        transition: {
          duration: 4 + i,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.5
        }
      })
    }), []);

    const miniCardVariants = useMemo(() => ({
      initial: { scale: 0, rotate: -90 },
      animate: (i) => ({ 
        scale: 1, 
        rotate: 0, 
        transition: { delay: 0.2 * i, type: "spring" } 
      }),
      hover: { scale: 1.05, y: -5, transition: { duration: 0.2 } }
    }), []);

    const decoVariants = useMemo(() => ({
      animate: (i) => ({
        y: [0, i % 2 === 0 ? -15 : 15, 0],
        rotate: [0, i % 2 === 0 ? 10 : -10, 0],
        transition: { duration: 6 + i, repeat: Infinity, ease: "easeInOut" }
      })
    }), []);

    const statsVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const statCardVariants = useMemo(() => ({
      initial: { opacity: 0, y: 30, scale: 0.8 },
      animate: (i) => ({ 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        transition: { delay: i * 0.1, duration: 0.6 } 
      }),
      hover: { scale: 1.05, y: -8, transition: { duration: 0.3 } }
    }), []);

    const statIconVariants = useMemo(() => ({
      hover: { rotate: 360, scale: 1.1, transition: { duration: 0.6 } }
    }), []);

    const statScaleVariants = useMemo(() => ({
      animate: (i) => ({
        scale: [1, 1.2, 1],
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }
      })
    }), []);

    const statNumberVariants = useMemo(() => ({
      initial: { scale: 0 },
      animate: (i) => ({ 
        scale: 1, 
        transition: { delay: i * 0.1 + 0.3, type: "spring" } 
      })
    }), []);

    const borderVariants = useMemo(() => ({
      animate: {
        rotate: 360,
        transition: { duration: 20, repeat: Infinity, ease: "linear" }
      },
      hover: { opacity: 0.3, transition: { duration: 0.3 } }
    }), []);

    return (
      <section className="py-24 px-6 relative">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            variants={aboutVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div
              variants={badgeVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              whileHover="hover"
            >
              <span className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 text-purple-300 text-sm font-medium mb-6">
                <Heart className="w-4 h-4 text-red-400" />
                About Me
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>
            <h2 className="text-6xl font-bold text-white mb-6">Visual Storyteller</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-center mb-20">
            {/* Content */}
            <motion.div
              variants={contentVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="relative">
                <motion.h3 
                  className="text-4xl font-bold text-white mb-6 flex items-center gap-3"
                  whileHover={{ color: '#a855f7' }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div
                    variants={sparkleRotateVariants}
                    animate="animate"
                  >
                    <Sparkles className="text-purple-400" size={32} />
                  </motion.div>
                  My Creative Journey
                </motion.h3>
                
                <motion.p 
                  className="text-gray-300 text-lg leading-relaxed mb-6"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  I am a visual storyteller with a deep love for aesthetics and motion. From conceptualizing striking graphics to editing cinematic videos and building stunning 3D environments, I aim to create experiences that captivate, inform, and inspire.
                </motion.p>
                
                <motion.p 
                  className="text-gray-300 text-lg leading-relaxed mb-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                >
                  My journey into digital art started with a simple fascination for colors, shapes, and motion. Over the years, I've honed my skills to bring creative visions to life through innovative design solutions.
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-2xl"></div>
                  <h4 className="text-2xl font-semibold text-white mb-4 flex items-center gap-3">
                    <motion.div
                      variants={sparkleScaleVariants}
                      animate="animate"
                    >
                      <Zap className="text-yellow-400" size={24} />
                    </motion.div>
                    My Philosophy
                  </h4>
                  <p className="text-gray-300 leading-relaxed relative z-10">
                    I believe that design is more than just aesthetics—it's about telling a story, evoking emotions, and making an impact. Every project is a new opportunity to innovate and bring fresh ideas to life.
                  </p>
                </motion.div>
              </div>
            </motion.div>

            {/* Enhanced Image Gallery */}
            <motion.div
              variants={imageVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              {/* Main workspace image */}
              <motion.div
                variants={workspaceVariants}
                whileHover="hover"
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-white/10 p-6 mb-6"
              >
                <div className="w-full h-80 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  {/* Dummy workspace image */}
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-blue-900/50"></div>
                  <div className="relative z-10 text-center">
                    <Monitor className="w-20 h-20 text-white/80 mx-auto mb-4" />
                    <p className="text-white/90 font-semibold text-lg">Creative Workspace</p>
                    <p className="text-white/60 text-sm">Where magic happens ✨</p>
                  </div>
                  
                  {/* Floating elements in workspace */}
                  {[Palette, Video, Camera, Code].map((Icon, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"
                      style={{
                        top: `${20 + i * 15}%`,
                        left: `${10 + i * 20}%`,
                      }}
                      custom={i}
                      variants={floatingElementVariants}
                      animate="animate"
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </motion.div>
                  ))}
                </div>
                
                <div className="absolute inset-6 bg-gradient-to-t from-black/50 to-transparent rounded-2xl pointer-events-none"></div>
              </motion.div>

              {/* Floating mini cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Palette, title: "Design", color: "from-pink-500 to-purple-500" },
                  { icon: Video, title: "Video", color: "from-blue-500 to-cyan-500" },
                  { icon: Camera, title: "Photo", color: "from-green-500 to-teal-500" },
                  { icon: Code, title: "Code", color: "from-orange-500 to-red-500" }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={miniCardVariants}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    whileHover="hover"
                    className={`bg-gradient-to-br ${item.color} p-4 rounded-2xl relative overflow-hidden group cursor-pointer`}
                  >
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
                    <item.icon className="w-8 h-8 text-white mb-2 relative z-10" />
                    <p className="text-white font-semibold text-sm relative z-10">{item.title}</p>
                    
                    <motion.div
                      variants={sparkleRotateVariants}
                      animate="animate"
                      className="absolute top-2 right-2 w-4 h-4 border border-white/30 rounded-full"
                    />
                  </motion.div>
                ))}
              </div>

              {/* Decorative elements */}
              <motion.div
                custom={0}
                variants={decoVariants}
                animate="animate"
                className="absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full border-2 border-white/10 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-purple-400" />
              </motion.div>

              <motion.div
                custom={1}
                variants={decoVariants}
                animate="animate"
                className="absolute -bottom-8 -left-8 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 rounded-2xl border-2 border-white/10 flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-red-400" />
              </motion.div>
            </motion.div>
          </div>

          {/* Enhanced Stats Section */}
          <motion.div
            variants={statsVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {[
              { icon: Award, number: "200+", label: "Projects Completed", color: "from-yellow-400 to-orange-500" },
              { icon: Users, number: "50+", label: "Happy Clients", color: "from-green-400 to-blue-500" },
              { icon: Star, number: "3+", label: "Years Experience", color: "from-purple-400 to-pink-500" },
              { icon: Coffee, number: "∞", label: "Cups of Coffee", color: "from-amber-400 to-orange-500" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={statCardVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                whileHover="hover"
                className="group relative"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 text-center relative overflow-hidden group-hover:border-purple-400/30 transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  
                  <motion.div
                    variants={statIconVariants}
                    whileHover="hover"
                    className="relative z-10 mb-4"
                  >
                    <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 relative`}>
                      <stat.icon className="w-8 h-8 text-white" />
                      <motion.div
                        custom={index}
                        variants={statScaleVariants}
                        animate="animate"
                        className="absolute inset-0 bg-white/20 rounded-2xl"
                      />
                    </div>
                  </motion.div>
                  
                  <motion.div
                    custom={index}
                    variants={statNumberVariants}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-white mb-2 relative z-10"
                  >
                    {stat.number}
                  </motion.div>
                  <div className="text-gray-300 text-sm font-medium relative z-10">{stat.label}</div>
                  
                  {/* Animated border */}
                  <motion.div
                    variants={borderVariants}
                    animate="animate"
                    whileHover="hover"
                    className="absolute inset-0 rounded-3xl"
                    style={{
                      background: `conic-gradient(from 0deg, transparent, ${stat.color.split(' ')[1]}, transparent)`,
                      opacity: 0,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    );
  };

  // Enhanced Skills Section with optimized animations
  const SkillsSection = () => {
    const skills = [
      { name: "Adobe Photoshop", level: 95, icon: "🎨", color: "from-blue-500 to-cyan-400" },
      { name: "Adobe Illustrator", level: 90, icon: "✏️", color: "from-orange-500 to-yellow-400" },
      { name: "Adobe Premiere Pro", level: 92, icon: "🎬", color: "from-purple-500 to-pink-400" },
      { name: "Adobe After Effects", level: 88, icon: "✨", color: "from-indigo-500 to-purple-400" },
      { name: "Motion Graphics", level: 85, icon: "🔄", color: "from-green-500 to-teal-400" },
      { name: "3D Animation", level: 80, icon: "📦", color: "from-red-500 to-pink-400" },
      { name: "Color Grading", level: 87, icon: "🌈", color: "from-yellow-500 to-red-400" },
      { name: "Sound Design", level: 75, icon: "🔊", color: "from-teal-500 to-blue-400" }
    ];

    const softwareLogos = [
      { name: "Photoshop", icon: "PS", color: "from-blue-600 to-blue-400" },
      { name: "Illustrator", icon: "AI", color: "from-orange-600 to-yellow-400" },
      { name: "Premiere Pro", icon: "PR", color: "from-purple-600 to-pink-400" },
      { name: "After Effects", icon: "AE", color: "from-indigo-600 to-purple-400" },
      { name: "Figma", icon: "FG", color: "from-red-500 to-orange-400" },
      { name: "Blender", icon: "BL", color: "from-orange-500 to-amber-400" }
    ];

    const skillsVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const skillCardVariants = useMemo(() => ({
      initial: { opacity: 0, x: (i) => i % 2 === 0 ? -50 : 50 },
      animate: (i) => ({ 
        opacity: 1, 
        x: 0, 
        transition: { delay: i * 0.1, duration: 0.8 } 
      }),
      hover: { scale: 1.03, y: -5, transition: { duration: 0.3 } }
    }), []);

    const progressVariants = useMemo(() => ({
      initial: { width: 0 },
      animate: (level) => ({ 
        width: `${level}%`, 
        transition: { duration: 2, ease: "easeOut" } 
      })
    }), []);

    const shimmerVariants = useMemo(() => ({
      animate: {
        x: ['-100%', '100%'],
        transition: { duration: 2, repeat: Infinity, ease: "linear" }
      }
    }), []);

    const percentageVariants = useMemo(() => ({
      initial: { opacity: 0, scale: 0, y: -10 },
      animate: (i) => ({ 
        opacity: 1, 
        scale: 1, 
        y: 0, 
        transition: { delay: i * 0.1 + 1.5, duration: 0.6 } 
      })
    }), []);

    const cornerVariants = useMemo(() => ({
      animate: {
        rotate: 360,
        transition: { duration: 20, repeat: Infinity, ease: "linear" }
      },
      hover: { opacity: 1, transition: { duration: 0.3 } }
    }), []);

    const softwareVariants = useMemo(() => ({
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const softwareCardVariants = useMemo(() => ({
      initial: { opacity: 0, scale: 0, rotate: -180 },
      animate: (i) => ({ 
        opacity: 1, 
        scale: 1, 
        rotate: 0, 
        transition: { delay: i * 0.1, type: "spring", stiffness: 200 } 
      }),
      hover: { scale: 1.2, y: -10, rotate: 5, transition: { duration: 0.3 } }
    }), []);

    const softwareBorderVariants = useMemo(() => ({
      animate: {
        rotate: 360,
        transition: { duration: 8, repeat: Infinity, ease: "linear" }
      },
      hover: { opacity: 1, transition: { duration: 0.3 } }
    }), []);

    const tooltipVariants = useMemo(() => ({
      initial: { opacity: 0, y: 10, scale: 0.8 },
      hover: { opacity: 1, y: -5, scale: 1, transition: { duration: 0.2 } }
    }), []);

    const ctaVariants = useMemo(() => ({
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const ctaButtonVariants = useMemo(() => ({
      hover: { 
        scale: 1.05, 
        boxShadow: "0 20px 40px rgba(168, 85, 247, 0.3)",
        transition: { duration: 0.3 }
      },
      tap: { scale: 0.95, transition: { duration: 0.1 } }
    }), []);

    const ctaArrowVariants = useMemo(() => ({
      animate: {
        x: [0, 5, 0],
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }
    }), []);

    return (
      <section className="py-24 px-6 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent relative overflow-hidden">
        {/* Enhanced background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-conic from-purple-500/5 via-blue-500/5 to-purple-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto relative">
          <motion.div
            variants={skillsVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              variants={badgeVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              whileHover="hover"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 text-purple-300 text-sm font-medium mb-6"
            >
              <Zap className="w-4 h-4 text-yellow-400" />
              Skills & Expertise
              <motion.div
                variants={sparkleRotateVariants}
                animate="animate"
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
            </motion.span>
            <h2 className="text-6xl font-bold text-white mb-6">Technical Arsenal</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Mastering the tools and technologies that bring creative visions to life
            </p>
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={skillCardVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                whileHover="hover"
                className="group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 relative overflow-hidden group-hover:border-purple-400/30 transition-all duration-500">
                  <div className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                  
                  <div className="flex items-center gap-6 mb-6 relative z-10">
                    <motion.div
                      whileHover={{ scale: 1.3, rotate: 15 }}
                      transition={{ duration: 0.3 }}
                      className="text-4xl"
                    >
                      {skill.icon}
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                        {skill.name}
                      </h3>
                      <p className="text-gray-400 text-sm">Professional Level • {skill.level}% Proficiency</p>
                    </div>
                  </div>
                  
                  <div className="relative">
                    <div className="bg-gray-700/50 rounded-full h-4 overflow-hidden backdrop-blur-sm border border-gray-600/30">
                      <motion.div
                        custom={skill.level}
                        variants={progressVariants}
                        initial="initial"
                        whileInView="animate"
                        viewport={{ once: true }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                      >
                        <motion.div
                          variants={shimmerVariants}
                          animate="animate"
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent w-1/3"
                        />
                      </motion.div>
                    </div>
                    
                    <motion.div
                      custom={index}
                      variants={percentageVariants}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                      className="absolute right-0 -top-12 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold"
                    >
                      {skill.level}%
                    </motion.div>
                  </div>

                  {/* Decorative corner element */}
                  <motion.div
                    variants={cornerVariants}
                    animate="animate"
                    whileHover="hover"
                    className="absolute top-4 right-4 w-8 h-8 border-2 border-purple-400/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Software Showcase */}
          <motion.div
            variants={softwareVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h3 className="text-3xl font-bold text-white mb-12 flex items-center justify-center gap-3">
              <Globe className="text-blue-400" />
              Software Mastery
              <Globe className="text-purple-400" />
            </h3>
            
            <div className="flex flex-wrap justify-center gap-8">
              {softwareLogos.map((software, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  variants={softwareCardVariants}
                  initial="initial"
                  whileInView="animate"
                  viewport={{ once: true }}
                  whileHover="hover"
                  className="group relative"
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${software.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-2xl group-hover:shadow-purple-500/25 transition-all duration-300 relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative z-10">{software.icon}</span>
                    
                    {/* Animated border */}
                    <motion.div
                      variants={softwareBorderVariants}
                      animate="animate"
                      whileHover="hover"
                      className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ 
                        backgroundClip: 'padding-box',
                        border: '2px solid transparent'
                      }}
                    />
                  </div>
                  
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                    className="text-xs text-gray-400 mt-3 group-hover:text-purple-300 transition-colors font-medium"
                  >
                    {software.name}
                  </motion.p>

                  {/* Hover effect tooltip */}
                  <motion.div
                    variants={tooltipVariants}
                    initial="initial"
                    whileHover="hover"
                    className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-3 py-1 rounded-full whitespace-nowrap pointer-events-none"
                  >
                    Expert Level
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Call to action */}
          <motion.div
            variants={ctaVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.button
              variants={ctaButtonVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-10 py-4 rounded-full font-semibold flex items-center gap-3 mx-auto group"
            >
              <Eye size={20} />
              <span>See Skills in Action</span>
              <motion.div
                variants={ctaArrowVariants}
                animate="animate"
              >
                <ArrowRight size={16} />
              </motion.div>
            </motion.button>
          </motion.div>
        </div>
      </section>
    );
  };

  // Enhanced Projects Section with optimized animations
  const ProjectsSection = () => {
    const projects = [
      {
        title: "Brand Identity System",
        category: "Branding",
        description: "Complete brand identity with logo design, color palette, typography, and brand guidelines for modern startups",
        image: "brand-identity",
        color: "from-pink-500 to-purple-500",
        icon: Palette,
        tags: ["Logo Design", "Brand Guidelines", "Typography"]
      },
      {
        title: "Social Media Campaign",
        category: "Social Media",
        description: "Engaging social media content strategy with custom graphics, animations, and video content for maximum engagement",
        image: "social-media",
        color: "from-blue-500 to-cyan-500",
        icon: Instagram,
        tags: ["Content Strategy", "Graphics", "Animations"]
      },
      {
        title: "Product Launch Video",
        category: "Video Production",
        description: "Cinematic product showcase video with professional cinematography, motion graphics, and color grading",
        image: "video-production",
        color: "from-green-500 to-teal-500",
        icon: Film,
        tags: ["Cinematography", "Motion Graphics", "Color Grading"]
      },
      {
        title: "3D Environment Design",
        category: "3D Visualization",
        description: "Immersive 3D environments for architectural visualization, product showcases, and virtual experiences",
        image: "3d-environment",
        color: "from-orange-500 to-red-500",
        icon: Box,
        tags: ["3D Modeling", "Lighting", "Rendering"]
      },
      {
        title: "Motion Graphics Reel",
        category: "Motion Design",
        description: "Dynamic motion graphics for explainer videos, brand storytelling, and digital advertising campaigns",
        image: "motion-graphics",
        color: "from-indigo-500 to-purple-500",
        icon: Layers,
        tags: ["Animation", "Storytelling", "Visual Effects"]
      },
      {
        title: "UI/UX Design System",
        category: "Digital Design",
        description: "Complete user interface design with interactive prototypes, user experience optimization, and design systems",
        image: "ui-ux-design",
        color: "from-cyan-500 to-blue-500",
        icon: Monitor,
        tags: ["UI Design", "Prototyping", "User Experience"]
      }
    ];

    const projectsVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const projectCardVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50, scale: 0.9 },
      animate: (i) => ({ 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        transition: { delay: i * 0.1, duration: 0.8 } 
      }),
      hover: { y: -10, scale: 1.02, transition: { duration: 0.3 } }
    }), []);

    const projectImageVariants = useMemo(() => ({
      hover: { scale: 1.03, rotate: 1, transition: { duration: 0.3 } }
    }), []);

    const floatingElementVariants = useMemo(() => ({
      animate: (i) => ({
        y: [0, -10, 0],
        rotate: [0, 360, 0],
        scale: [1, 1.2, 1],
        transition: {
          duration: 4 + i,
          repeat: Infinity,
          ease: "easeInOut",
          delay: i * 0.5
        }
      })
    }), []);

    const gridVariants = useMemo(() => ({
      animate: (i) => ({
        opacity: [0.1, 0.3, 0.1],
        transition: {
          duration: 2,
          repeat: Infinity,
          delay: i * 0.1,
          ease: "easeInOut"
        }
      })
    }), []);

    const overlayVariants = useMemo(() => ({
      initial: { opacity: 0 },
      hover: { opacity: 1, transition: { duration: 0.3 } }
    }), []);

    const viewButtonVariants = useMemo(() => ({
      hover: { scale: 1.1, transition: { duration: 0.2 } },
      tap: { scale: 0.95, transition: { duration: 0.1 } }
    }), []);

    const categoryBadgeVariants = useMemo(() => ({
      initial: { scale: 0, opacity: 0 },
      animate: { scale: 1, opacity: 1, transition: { delay: 0.2, type: "spring" } }
    }), []);

    const projectInfoVariants = useMemo(() => ({
      hover: { color: '#a855f7', transition: { duration: 0.3 } }
    }), []);

    // Dummy image component
    const DummyProjectImage = ({ type, color }) => {
      const imageContent = {
        "brand-identity": {
          icon: Palette,
          elements: [
            { icon: "🎨", pos: "top-4 left-4" },
            { icon: "📝", pos: "top-4 right-4" },
            { icon: "🎯", pos: "bottom-4 left-4" },
            { icon: "✨", pos: "bottom-4 right-4" }
          ]
        },
        "social-media": {
          icon: Instagram,
          elements: [
            { icon: "❤️", pos: "top-6 left-6" },
            { icon: "💬", pos: "top-6 right-6" },
            { icon: "📊", pos: "bottom-6 left-6" },
            { icon: "🚀", pos: "bottom-6 right-6" }
          ]
        },
        "video-production": {
          icon: Film,
          elements: [
            { icon: "🎬", pos: "top-4 left-4" },
            { icon: "🎵", pos: "top-4 right-4" },
            { icon: "🌈", pos: "bottom-4 left-4" },
            { icon: "⚡", pos: "bottom-4 right-4" }
          ]
        },
        "3d-environment": {
          icon: Box,
          elements: [
            { icon: "🏢", pos: "top-4 left-4" },
            { icon: "💡", pos: "top-4 right-4" },
            { icon: "🎭", pos: "bottom-4 left-4" },
            { icon: "🔮", pos: "bottom-4 right-4" }
          ]
        },
        "motion-graphics": {
          icon: Layers,
          elements: [
            { icon: "🔄", pos: "top-4 left-4" },
            { icon: "✨", pos: "top-4 right-4" },
            { icon: "🎪", pos: "bottom-4 left-4" },
            { icon: "🎊", pos: "bottom-4 right-4" }
          ]
        },
        "ui-ux-design": {
          icon: Monitor,
          elements: [
            { icon: "📱", pos: "top-4 left-4" },
            { icon: "🖱️", pos: "top-4 right-4" },
            { icon: "🎨", pos: "bottom-4 left-4" },
            { icon: "👥", pos: "bottom-4 right-4" }
          ]
        }
      };

      const content = imageContent[type];

      return (
        <div className={`w-full h-64 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          
          {/* Main icon */}
          <motion.div
            variants={centerLogoVariants}
            animate="animate"
            className="relative z-10"
          >
            <content.icon className="w-16 h-16 text-white" />
          </motion.div>

          {/* Floating elements */}
          {content.elements.map((element, i) => (
            <motion.div
              key={i}
              className={`absolute ${element.pos} text-2xl`}
              custom={i}
              variants={floatingElementVariants}
              animate="animate"
            >
              {element.icon}
            </motion.div>
          ))}

          {/* Animated grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="grid grid-cols-6 grid-rows-4 h-full w-full">
              {[...Array(24)].map((_, i) => (
                <motion.div
                  key={i}
                  className="border border-white/20"
                  custom={i}
                  variants={gridVariants}
                  animate="animate"
                />
              ))}
            </div>
          </div>
        </div>
      );
    };

    return (
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Enhanced background */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-purple-500/5 to-transparent rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <motion.div
            variants={projectsVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.span
              variants={badgeVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              whileHover="hover"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 text-purple-300 text-sm font-medium mb-6"
            >
              <Star className="w-4 h-4 text-yellow-400" />
              Featured Projects
              <motion.div
                variants={sparkleRotateVariants}
                animate="animate"
              >
                <Sparkles className="w-4 h-4" />
              </motion.div>
            </motion.span>
            <h2 className="text-6xl font-bold text-white mb-6">Creative Portfolio</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Showcasing my best work in graphic design, video editing, and visual storytelling
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={projectCardVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                whileHover="hover"
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden group-hover:border-purple-400/30 transition-all duration-500 relative">
                  {/* Project Image */}
                  <div className="relative overflow-hidden">
                    <motion.div
                      variants={projectImageVariants}
                      whileHover="hover"
                    >
                      <DummyProjectImage type={project.image} color={project.color} />
                    </motion.div>
                    
                    {/* Overlay */}
                    <motion.div
                      variants={overlayVariants}
                      initial="initial"
                      whileHover="hover"
                      className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    >
                      <div className="absolute bottom-4 left-4 right-4">
                        <motion.button
                          variants={viewButtonVariants}
                          whileHover="hover"
                          whileTap="tap"
                          className="bg-white/20 backdrop-blur-sm border border-white/20 rounded-full p-3 text-white hover:bg-white/30 transition-colors"
                        >
                          <Eye size={20} />
                        </motion.button>
                      </div>
                    </motion.div>

                    {/* Category Badge */}
                    <motion.div
                      variants={categoryBadgeVariants}
                      initial="initial"
                      animate="animate"
                      className="absolute top-4 left-4"
                    >
                      <span className={`bg-gradient-to-r ${project.color} px-3 py-1 rounded-full text-white text-sm font-medium shadow-lg`}>
                        {project.category}
                      </span>
                    </motion.div>
                  </div>

                  {/* Project Info */}
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <project.icon className="w-6 h-6 text-purple-400" />
                      <motion.h3 
                        variants={projectInfoVariants}
                        whileHover="hover"
                        className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors"
                      >
                        {project.title}
                      </motion.h3>
                    </div>
                    
                    <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 2).map((tag, i) => (
                        <span
                          key={i}
                          className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-lg text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 2 && (
                        <span className="text-purple-400 text-xs py-1">
                          +{project.tags.length - 2} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  // Contact Section with optimized animations
  const ContactSection = () => {
    const contactVariants = useMemo(() => ({
      initial: { opacity: 0, y: 50 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const contactInfoVariants = useMemo(() => ({
      initial: { opacity: 0, x: -50 },
      animate: { opacity: 1, x: 0, transition: { duration: 0.8 } }
    }), []);

    const contactFormVariants = useMemo(() => ({
      initial: { opacity: 0, x: 50 },
      animate: { opacity: 1, x: 0, transition: { duration: 0.8 } }
    }), []);

    const contactCardVariants = useMemo(() => ({
      hover: { scale: 1.02, x: 10, transition: { duration: 0.3 } }
    }), []);

    const quoteVariants = useMemo(() => ({
      initial: { opacity: 0, scale: 0.9 },
      animate: { opacity: 1, scale: 1, transition: { duration: 0.8 } }
    }), []);

    const ctaVariants = useMemo(() => ({
      initial: { opacity: 0, y: 30 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const ctaButtonVariants = useMemo(() => ({
      hover: { scale: 1.05, y: -3, transition: { duration: 0.3 } },
      tap: { scale: 0.95, transition: { duration: 0.1 } }
    }), []);
    const ctaArrowVariants = useMemo(() => ({
      animate: {
        x: [0, 5, 0],
        transition: { duration: 2, repeat: Infinity, ease: "easeInOut" }
      }
    }), []);
    return (
      <section className="py-24 px-6 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <motion.div
            variants={contactVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <motion.span
              variants={badgeVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-sm border border-purple-500/30 rounded-full px-6 py-3 text-purple-300 text-sm font-medium mb-6"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              Get In Touch
              <Heart className="w-4 h-4 text-red-400" />
            </motion.span>
            <h2 className="text-6xl font-bold text-white mb-6">Let's Create Together</h2>
            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 to-blue-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Ready to bring your vision to life? Let's discuss your next project and create something amazing together.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mb-16">
            {/* Contact Info */}
            <motion.div
              variants={contactInfoVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
                  <Phone className="text-green-400" />
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  {/* Phone */}
                  <motion.div
                    variants={contactCardVariants}
                    whileHover="hover"
                    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl group hover:border-green-400/30 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-green-400 font-medium">Phone</p>
                      <p className="text-white text-lg">+91 738-9588-967</p>
                    </div>
                  </motion.div>

                  {/* Instagram */}
                  <motion.div
                    variants={contactCardVariants}
                    whileHover="hover"
                    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl group hover:border-pink-400/30 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <Instagram className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-pink-400 font-medium">Instagram</p>
                      <p className="text-white text-lg">@after_glow_04</p>
                    </div>
                  </motion.div>

                  {/* Behance */}
                  <motion.div
                    variants={contactCardVariants}
                    whileHover="hover"
                    className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl group hover:border-blue-400/30 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <Globe className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-blue-400 font-medium">Portfolio</p>
                      <p className="text-white text-sm">behance.net/gallery/221202723</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Quote */}
              <motion.div
                variants={quoteVariants}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-2xl"></div>
                <div className="relative z-10">
                  <div className="text-4xl text-purple-400 mb-4">"</div>
                  <p className="text-xl text-white font-light italic mb-4">
                    DESIGNING VISUALS, EDITING MOMENTS, CREATING IMPACT.
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                      KP
                    </div>
                    <div>
                      <p className="text-white font-semibold">Ketan Patel</p>
                      <p className="text-gray-400 text-sm">Creative Designer</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              variants={contactFormVariants}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>
                
                <div>
                  <input
                    type="text"
                    placeholder="Subject"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-colors"
                  />
                </div>
                
                <div>
                  <textarea
                    rows="5"
                    placeholder="Your Message"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:border-purple-400 focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>
                
                <motion.button
                  variants={ctaButtonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-3 shadow-2xl hover:shadow-purple-500/25 transition-all duration-300"
                >
                  <Mail size={20} />
                  Send Message
                  <motion.div
                    variants={ctaArrowVariants}
                    animate="animate"
                  >
                    <ArrowRight size={16} />
                  </motion.div>
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* CTA Section */}
          <motion.div
            variants={ctaVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                variants={ctaButtonVariants}
                whileHover="hover"
                whileTap="tap"
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-3 rounded-full font-semibold flex items-center gap-3 justify-center"
              >
                <Phone size={20} />
                Call Now
              </motion.button>
              
              <motion.button
                variants={ctaButtonVariants}
                whileHover="hover"
                whileTap="tap"
                className="border-2 border-purple-400 text-purple-400 px-8 py-3 rounded-full font-semibold hover:bg-purple-400 hover:text-white transition-all duration-300 flex items-center gap-3 justify-center"
              >
                <Download size={20} />
                Download CV
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    );
  };

  // Footer Section with optimized animations
  const Footer = () => {
    const footerVariants = useMemo(() => ({
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0, transition: { duration: 0.8 } }
    }), []);

    const logoVariants = useMemo(() => ({
      animate: {
        rotate: 360,
        transition: { duration: 20, repeat: Infinity, ease: "linear" }
      }
    }), []);

    const socialButtonVariants = useMemo(() => ({
      hover: { scale: 1.2, y: -3, transition: { duration: 0.3 } },
      tap: { scale: 0.95, transition: { duration: 0.1 } }
    }), []);

    return (
      <footer className="py-12 px-6 border-t border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto">
          <motion.div
            variants={footerVariants}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-8"
          >
            {/* Logo and Info */}
            <div className="flex items-center gap-4">
              <motion.div
                variants={logoVariants}
                animate="animate"
                className="w-12 h-12 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-xl flex items-center justify-center"
              >
                <span className="text-white font-bold text-lg">K</span>
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-white">Ketan Patel</h3>
                <p className="text-gray-400 text-sm">Creative Designer & Video Editor</p>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              {[
                { icon: Instagram, color: "hover:text-pink-400", label: "Instagram" },
                { icon: Globe, color: "hover:text-blue-400", label: "Behance" },
                { icon: Phone, color: "hover:text-green-400", label: "Phone" }
              ].map((social, index) => (
                <motion.button
                  key={index}
                  variants={socialButtonVariants}
                  whileHover="hover"
                  whileTap="tap"
                  className={`text-gray-400 ${social.color} transition-colors duration-300`}
                  title={social.label}
                >
                  <social.icon size={24} />
                </motion.button>
              ))}
            </div>
          </motion.div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Ketan Patel. All rights reserved. • Designed with ♥ by After Glow
            </p>
          </div>
        </div>
      </footer>
    );
  };

  // Main Portfolio Component - Add the remaining sections to the main return
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white relative overflow-x-hidden">
      <MouseFollower />
      
      <AnimatePresence>
        {loading && <Loader />}
      </AnimatePresence>

      {!loading && (
        <>
          <NavBar />
          
          {activeSection === 'home' && <HeroSection />}
          {activeSection === 'about' && <AboutSection />}
          {activeSection === 'skills' && <SkillsSection />}
          {activeSection === 'projects' && <ProjectsSection />}
          {activeSection === 'contact' && <ContactSection />}
          
          {/* Always show footer */}
          <Footer />
        </>
      )}
    </div>
  );
};

export default App;