import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Github, Linkedin, Mail, Instagram, Twitter, Download, ChevronLeft, ChevronRight, Code, Sparkles, X, Loader2, ExternalLink, Menu, AlertCircle, CheckCircle, Play, Pause, Terminal, Cpu, Layers, Palette, Globe, Zap, Rocket } from 'lucide-react';

// --- DATA ---
const socialLinks = [
  { icon: Github, url: 'https://github.com', name: 'GitHub', ariaLabel: 'Visit my GitHub profile' },
  { icon: Linkedin, url: 'https://linkedin.com', name: 'LinkedIn', ariaLabel: 'Connect with me on LinkedIn' },
  { icon: Instagram, url: 'https://www.instagram.com/st0wneyy024/_', name: 'Instagram', ariaLabel: 'Follow me on Instagram' },
  { icon: Twitter, url: 'https://twitter.com', name: 'Twitter', ariaLabel: 'Follow me on Twitter' },
];

const lifestyleWorks = [
  { id: 1, title: 'Code Sessions', image: 'images/e.jpg', alt: 'Late night coding sessions' },
  { id: 2, title: 'Tech Setup', image: 'images/t.jpg', alt: 'Development workstation' },
  { id: 3, title: 'Creative Space', image: 'images/h.jpg', alt: 'Productive work environment' },
];

const webProjects = [
  { id: 1, image: 'images/m.png', title: 'E-Commerce Platform', tech: 'React + MySQL', description: 'Full-featured online shopping platform', liveUrl: '#', githubUrl: '#' },
  { id: 2, image: 'images/m.png', title: 'Dashboard System', tech: 'PHP + Tailwind', description: 'Analytics and management dashboard', liveUrl: '#', githubUrl: '#' },
  { id: 3, image: 'images/m.png', title: 'Portfolio Website', tech: 'React + Tailwind', description: 'Modern portfolio showcase', liveUrl: '#', githubUrl: '#' },
  { id: 4, image: 'images/m.png', title: 'Booking System', tech: 'Full-Stack', description: 'Appointment scheduling application', liveUrl: '#', githubUrl: '#' },
  { id: 5, image: 'images/m.png', title: 'CMS Platform', tech: 'PHP + MySQL', description: 'Content management system', liveUrl: '#', githubUrl: '#' },
  { id: 6, image: 'images/m.png', title: 'Social App', tech: 'React + PHP', description: 'Social networking application', liveUrl: '#', githubUrl: '#' },
  { id: 7, image: 'images/m.png', title: 'Business Site', tech: 'React + Tailwind', description: 'Corporate website design', liveUrl: '#', githubUrl: '#' },
  { id: 8, image: 'images/m.png', title: 'Admin Panel', tech: 'Full-Stack', description: 'Administrative control panel', liveUrl: '#', githubUrl: '#' },
];

const expertiseTags = ['Web Dev', 'UI/UX', 'Full-Stack'];

const expertiseContent = {
  'Web Dev': {
    title: 'Modern Web Development',
    description: 'Building responsive, high-performance web applications using cutting-edge technologies and frameworks. Focus on clean code and optimal user experience.',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'Next.js'],
    icon: '💻',
    gradient: 'from-blue-500 to-cyan-500'
  },
  'UI/UX': {
    title: 'UI/UX Design & Development',
    description: 'Creating intuitive user interfaces and seamless user experiences. From wireframes to production-ready components with pixel-perfect implementation.',
    skills: ['Figma', 'Tailwind CSS', 'Motion Design', 'Prototyping'],
    icon: '🎨',
    gradient: 'from-purple-500 to-pink-500'
  },
  'Full-Stack': {
    title: 'Full-Stack Solutions',
    description: 'End-to-end development from database design to frontend implementation. Building scalable architectures and robust backend systems.',
    skills: ['Node.js', 'PHP', 'MySQL', 'APIs'],
    icon: '⚡',
    gradient: 'from-yellow-500 to-orange-500'
  }
};

// --- ANIMATION UTILITIES ---
const useTypewriter = (text, speed = 50) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timer = setTimeout(() => {
        setDisplayText(prev => prev + text.charAt(index));
        setIndex(index + 1);
      }, speed);
      return () => clearTimeout(timer);
    }
  }, [index, text, speed]);

  const reset = useCallback(() => {
    setDisplayText('');
    setIndex(0);
  }, []);

  return { displayText, reset };
};

// --- UTILITY HOOKS ---
const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handler = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);
  
  return prefersReducedMotion;
};

const useScrollProgress = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setScrollProgress(progress);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return scrollProgress;
};

// --- FLOATING PARTICLES BACKGROUND ---
const FloatingParticles = ({ count = 30 }) => {
  const prefersReducedMotion = useReducedMotion();
  
  if (prefersReducedMotion) return null;
  
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-gradient-to-r from-yellow-500/20 to-cyan-500/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animation: `float ${15 + Math.random() * 20}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
            transform: `scale(${0.5 + Math.random() * 1.5})`
          }}
        />
      ))}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.2;
          }
          25% {
            transform: translateY(-20px) translateX(10px) rotate(90deg);
            opacity: 0.5;
          }
          50% {
            transform: translateY(-40px) translateX(-10px) rotate(180deg);
            opacity: 0.8;
          }
          75% {
            transform: translateY(-20px) translateX(10px) rotate(270deg);
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
};

// --- IMAGE COMPONENT WITH LOADING STATE ---
const ImageWithLoading = ({ src, alt, className, onLoad }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {loading && !error && (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 animate-pulse flex items-center justify-center" aria-hidden="true">
          <div className="relative">
            <div className="w-12 h-12 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin"></div>
            <Code className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-5 h-5 text-yellow-500" />
          </div>
        </div>
      )}
      {error && (
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-800 to-zinc-900 flex items-center justify-center" aria-label="Failed to load image">
          <div className="text-center">
            <Terminal className="w-12 h-12 text-zinc-600 mx-auto mb-2" />
            <span className="text-zinc-500 text-sm">Failed to load image</span>
          </div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        className={`${className} ${loading ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} transition-all duration-700`}
        onLoad={() => {
          setLoading(false);
          onLoad?.();
        }}
        onError={() => {
          setLoading(false);
          setError(true);
        }}
      />
    </div>
  );
};

// --- TOAST NOTIFICATION ---
const Toast = ({ message, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div 
      className="fixed bottom-8 right-8 bg-gradient-to-r from-zinc-900 to-zinc-800 border-l-4 border-yellow-500 text-white px-6 py-4 rounded-r-xl shadow-2xl shadow-yellow-500/20 flex items-center gap-3 z-50 animate-[slideInRight_0.5s_ease-out] backdrop-blur-sm"
      role="alert"
      aria-live="polite"
    >
      <div className="relative">
        <div className="w-6 h-6 border-2 border-green-400 rounded-full animate-ping absolute"></div>
        <CheckCircle className="w-6 h-6 text-green-400 relative" />
      </div>
      <span className="font-medium">{message}</span>
      <button 
        onClick={onClose}
        className="hover:text-yellow-500 transition-colors ml-2 p-1 rounded-full hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// --- PROJECT CARD WITH HOVER EFFECTS ---
const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:border-yellow-500/50 hover:shadow-2xl hover:shadow-yellow-500/10"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow effect */}
      <div className={`absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-cyan-500/0 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
      
      <div className="relative p-1">
        {/* Image container */}
        <div className="aspect-video rounded-xl overflow-hidden bg-gradient-to-br from-zinc-900 to-black">
          <ImageWithLoading
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
        </div>
        
        {/* Content */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">{project.title}</h3>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 border border-yellow-500/20 rounded-full">
                <Terminal className="w-3 h-3 text-yellow-500" />
                <span className="text-yellow-500 text-sm font-medium">{project.tech}</span>
              </div>
            </div>
            <div className={`flex gap-2 transform transition-all duration-500 ${isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'}`}>
              <a href={project.liveUrl} className="w-10 h-10 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-600 flex items-center justify-center hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-yellow-500" aria-label={`View live demo of ${project.title}`}>
                <Globe className="w-4 h-4 text-black" />
              </a>
              <a href={project.githubUrl} className="w-10 h-10 rounded-full bg-gradient-to-r from-zinc-800 to-zinc-900 border border-zinc-700 flex items-center justify-center hover:scale-110 hover:border-yellow-500 transition-all focus:outline-none focus:ring-2 focus:ring-yellow-500" aria-label={`View source code of ${project.title}`}>
                <Github className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>
          
          <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{project.description}</p>
          
          {/* Animated underline */}
          <div className={`h-0.5 bg-gradient-to-r from-yellow-500 to-cyan-500 mt-4 transform transition-all duration-500 ${isHovered ? 'w-full' : 'w-0'}`}></div>
        </div>
      </div>
    </div>
  );
};

// --- GRADIENT TEXT COMPONENT ---
const GradientText = ({ children, className = '' }) => (
  <span className={`bg-gradient-to-r from-yellow-400 via-yellow-500 to-cyan-500 bg-clip-text text-transparent ${className}`}>
    {children}
  </span>
);

// --- COMPONENTS ---
const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const scrollProgress = useScrollProgress();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'services', 'project', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
    setActiveSection(id);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/95 backdrop-blur-xl py-3 shadow-2xl shadow-black/50' : 'bg-transparent py-5'
      }`}
      role="banner"
    >
      {/* Animated border */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-500 via-cyan-500 to-purple-500 transform transition-transform duration-1000 ${scrolled ? 'scale-x-100' : 'scale-x-0'}`}></div>

      {/* Progress bar */}
      <div 
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-yellow-500 to-cyan-500 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        role="progressbar"
        aria-valuenow={scrollProgress}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-label="Page scroll progress"
      />

      <nav className="container mx-auto px-4 sm:px-6 flex items-center justify-between" role="navigation" aria-label="Main navigation">
        <a 
          href="#home" 
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:rounded-xl p-2 group"
        >
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-cyan-500 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Code className="w-6 h-6 text-black" />
            </div>
            <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
          </div>
          <span className="text-2xl font-black text-white tracking-tight">
            ST<span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">0</span>WNEYY
          </span>
        </a>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-2">
          {[
            { id: 'home', label: 'Home', icon: <Sparkles className="w-4 h-4" /> },
            { id: 'services', label: 'Services', icon: <Layers className="w-4 h-4" /> },
            { id: 'project', label: 'Projects', icon: <Terminal className="w-4 h-4" /> },
            { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> }
          ].map(({ id, label, icon }) => (
            <button
              key={id}
              onClick={() => scrollToSection(id)}
              className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:scale-105 ${
                activeSection === id 
                  ? 'bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 text-yellow-400 border border-yellow-500/20' 
                  : 'text-gray-300 hover:text-yellow-400 hover:bg-zinc-900/50'
              }`}
              aria-current={activeSection === id ? 'page' : undefined}
            >
              {icon}
              {label}
              {activeSection === id && (
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-full animate-pulse"></span>
              )}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden relative w-10 h-10 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 flex items-center justify-center hover:border-yellow-500 transition-all focus:outline-none focus:ring-2 focus:ring-yellow-500 group"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <div className="relative w-6 h-6">
            <span className={`absolute left-0 w-6 h-0.5 bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? 'top-3 rotate-45 bg-yellow-500' : 'top-1'}`}></span>
            <span className={`absolute left-0 top-3 w-6 h-0.5 bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
            <span className={`absolute left-0 w-6 h-0.5 bg-gray-300 transition-all duration-300 ${mobileMenuOpen ? 'top-3 -rotate-45 bg-yellow-500' : 'top-5'}`}></span>
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        id="mobile-menu"
        className={`md:hidden bg-gradient-to-b from-black/95 to-zinc-950/95 backdrop-blur-xl border-t border-zinc-800 transition-all duration-500 ${
          mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
        role="menu"
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="container mx-auto px-6 py-6 flex flex-col gap-2">
          {['home', 'services', 'project', 'contact'].map((section) => (
            <button
              key={section}
              onClick={() => scrollToSection(section)}
              className={`flex items-center gap-3 text-left py-4 px-6 rounded-xl font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                activeSection === section
                  ? 'bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 text-yellow-400 border border-yellow-500/20'
                  : 'text-gray-300 hover:text-yellow-400 hover:bg-zinc-900/50'
              }`}
              role="menuitem"
            >
              {section === 'home' && <Sparkles className="w-5 h-5" />}
              {section === 'services' && <Layers className="w-5 h-5" />}
              {section === 'project' && <Terminal className="w-5 h-5" />}
              {section === 'contact' && <Mail className="w-5 h-5" />}
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
};

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [toast, setToast] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const { displayText } = useTypewriter("Building Digital Experiences", 30);
  const cursorRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const handleDownload = () => {
    setToast('Resume downloaded successfully!');
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Ethan_Craig_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 overflow-hidden pt-20">
      <FloatingParticles count={40} />
      
      {/* Animated grid background */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: `
              linear-gradient(to right, #3b82f6 1px, transparent 1px),
              linear-gradient(to bottom, #3b82f6 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
            maskImage: 'radial-gradient(ellipse at center, transparent 20%, black 70%)'
          }}
        ></div>
      </div>

      {/* Glowing orbs */}
      {!prefersReducedMotion && (
        <>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '8s' }}></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '1s' }}></div>
        </>
      )}

      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <div className={`space-y-8 order-2 lg:order-1 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="space-y-6">
              <div className="inline-block">
                <div className="flex items-center gap-3 mb-6">
                  <div className="relative">
                    <Sparkles className="w-8 h-8 text-yellow-500 animate-pulse" />
                    <div className="absolute -inset-2 bg-yellow-500/20 rounded-full blur-md animate-ping" style={{ animationDuration: '2s' }}></div>
                  </div>
                  <div className="overflow-hidden">
                    <span className="text-yellow-500 text-sm font-bold tracking-widest uppercase inline-block animate-[slideInLeft_0.8s_ease-out]">
                      Full-Stack Developer
                    </span>
                  </div>
                </div>
                
                <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-tight text-white mb-4">
                  Ethan <GradientText>Craig</GradientText>
                </h1>
                
                <div className="flex items-center gap-3 mb-6">
                  <div className="h-8 flex items-center">
                    <span className="text-2xl md:text-3xl text-gray-300 font-light tracking-wide">
                      {displayText}
                    </span>
                    <span ref={cursorRef} className="ml-1 w-0.5 h-8 bg-yellow-500 animate-pulse"></span>
                  </div>
                </div>
              </div>

              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl">
                I craft <GradientText className="font-bold">high-performance web applications</GradientText> and 
                <GradientText className="font-bold"> immersive digital experiences</GradientText> using modern technologies.
                Transforming ideas into reality through code.
              </p>

              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={handleDownload}
                  className="group relative px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black rounded-xl font-bold hover:from-yellow-600 hover:to-yellow-700 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50 focus:outline-none focus:ring-4 focus:ring-yellow-500/50 active:scale-95 overflow-hidden"
                  aria-label="Download my resume"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                    Download Resume
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </button>
                
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="group relative px-8 py-4 border-2 border-yellow-500/30 text-yellow-500 rounded-xl font-bold hover:bg-yellow-500/10 transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-500/50 active:scale-95 overflow-hidden"
                  aria-label="Contact me"
                >
                  <span className="relative z-10">Get In Touch</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </button>
              </div>
            </div>

            {/* Tech Stack Badges */}
            <div className="space-y-4">
              <p className="text-gray-400 text-sm font-medium">TECH STACK</p>
              <div className="flex flex-wrap gap-3">
                {['React', 'TypeScript', 'Node.js', 'PHP', 'MySQL', 'Tailwind'].map((tech, i) => (
                  <div 
                    key={tech}
                    className="px-4 py-2 bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 rounded-lg text-gray-300 font-medium text-sm hover:text-yellow-400 hover:border-yellow-500/50 transition-all hover:scale-105 cursor-pointer"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-12 h-12 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:border-yellow-500 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  aria-label={link.ariaLabel}
                >
                  <link.icon className="w-5 h-5" />
                  <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Developer Setup Showcase */}
          <div className={`relative order-1 lg:order-2 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <div className="relative mx-auto max-w-lg">
              {/* Main showcase card */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 p-1 shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 group">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className="relative bg-gradient-to-b from-zinc-950 to-black rounded-2xl overflow-hidden">
                  {/* Code editor header */}
                  <div className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-zinc-900 to-black border-b border-zinc-800">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    </div>
                    <div className="flex-1 text-center">
                      <code className="text-gray-400 text-sm font-mono">portfolio.jsx</code>
                    </div>
                  </div>
                  
                  {/* Code content */}
                  <div className="p-6 md:p-8">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-yellow-500/50 shadow-xl group-hover:scale-110 transition-transform duration-500">
                          <ImageWithLoading
                            src="images/profile.jpg"
                            alt="Ethan Craig - Full Stack Developer"
                            className="w-full h-full object-cover"
                            onLoad={handleImageLoad}
                          />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white">Ethan Craig</h3>
                          <p className="text-yellow-500 font-medium">Full-Stack Developer</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Code className="w-4 h-4 text-cyan-500" />
                          <span className="text-gray-400 text-sm font-mono">const developer = {'{'}</span>
                        </div>
                        
                        <div className="ml-6 space-y-2">
                          <div className="flex items-center gap-2">
                            <span className="text-purple-500 font-mono">expertise</span>
                            <span className="text-gray-500">:</span>
                            <span className="text-yellow-400 font-mono">["React", "Node", "UI/UX"]</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-purple-500 font-mono">experience</span>
                            <span className="text-gray-500">:</span>
                            <span className="text-cyan-400 font-mono">"3+ years"</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-purple-500 font-mono">available</span>
                            <span className="text-gray-500">:</span>
                            <span className="text-green-400 font-mono animate-pulse">true</span>
                          </div>
                        </div>
                        
                        <div className="text-gray-400 text-sm font-mono">{'}'}</div>
                      </div>
                      
                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-4 pt-4">
                        {[
                          { value: '50+', label: 'Projects' },
                          { value: '100%', label: 'Satisfaction' },
                          { value: '24/7', label: 'Available' }
                        ].map((stat) => (
                          <div key={stat.label} className="text-center p-3 bg-gradient-to-b from-zinc-900 to-black rounded-xl border border-zinc-800 hover:border-yellow-500/50 transition-colors">
                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                            <div className="text-gray-400 text-xs mt-1">{stat.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating elements */}
              {!prefersReducedMotion && (
                <>
                  <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-2xl rotate-12 animate-float" style={{ animationDuration: '6s' }}></div>
                  <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-2xl -rotate-12 animate-float" style={{ animationDuration: '8s', animationDelay: '1s' }}></div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {!prefersReducedMotion && (
        <button
          onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce focus:outline-none focus:ring-4 focus:ring-yellow-500/50 rounded-full p-2 z-20"
          aria-label="Scroll to next section"
        >
          <div className="w-8 h-12 border-2 border-yellow-500/50 rounded-full flex justify-center p-2 backdrop-blur-sm bg-black/20">
            <div className="w-1 h-3 bg-gradient-to-b from-yellow-500 to-cyan-500 rounded-full animate-pulse"></div>
          </div>
          <span className="text-gray-500 text-xs font-medium tracking-wider">EXPLORE</span>
        </button>
      )}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </section>
  );
};

const WorkExpertise = () => {
  const [activeTag, setActiveTag] = useState('Web Dev');
  const [loading, setLoading] = useState(false);

  const handleTagClick = (tag) => {
    setLoading(true);
    setActiveTag(tag);
    setTimeout(() => setLoading(false), 300);
  };

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black"></div>
      
      {/* Animated gradient lines */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            repeating-linear-gradient(90deg, transparent, transparent 50px, #3b82f6 50px, #3b82f6 51px),
            repeating-linear-gradient(0deg, transparent, transparent 50px, #3b82f6 50px, #3b82f6 51px)
          `,
          backgroundSize: '100px 100px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 border border-yellow-500/20 rounded-full mb-6">
            <Layers className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm font-bold tracking-wider">EXPERTISE</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            My <GradientText>Services</GradientText>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Specialized solutions tailored to bring your digital vision to life
          </p>

          {/* Expertise Tags */}
          <div 
            className="flex justify-center gap-3 sm:gap-4 flex-wrap mb-16"
            role="tablist"
            aria-label="Expertise categories"
          >
            {expertiseTags.map(tag => (
              <button
                key={tag}
                onClick={() => handleTagClick(tag)}
                role="tab"
                aria-selected={activeTag === tag}
                aria-controls={`panel-${tag}`}
                className={`group relative px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-yellow-500/50 overflow-hidden ${
                  activeTag === tag
                    ? `text-black shadow-2xl scale-105 ${expertiseContent[tag].gradient.replace('from-', 'bg-gradient-to-r from-')}`
                    : 'text-gray-300 hover:text-white bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 hover:border-yellow-500/50 hover:scale-105'
                }`}
              >
                <span className="relative z-10 flex items-center gap-3">
                  {tag}
                  {activeTag === tag && <Zap className="w-5 h-5 animate-pulse" />}
                </span>
                {activeTag === tag && (
                  <div className="absolute inset-0 bg-white/10"></div>
                )}
              </button>
            ))}
          </div>

          {/* Dynamic Content Area */}
          <div className="max-w-5xl mx-auto">
            <div 
              id={`panel-${activeTag}`}
              role="tabpanel"
              aria-labelledby={activeTag}
              className="relative bg-gradient-to-br from-zinc-900/50 to-black/50 border border-zinc-800 rounded-3xl p-8 md:p-12 backdrop-blur-sm hover:border-yellow-500/50 transition-all duration-500 overflow-hidden"
            >
              {/* Animated background */}
              <div className={`absolute inset-0 opacity-10 ${expertiseContent[activeTag].gradient.replace('from-', 'bg-gradient-to-r from-')} animate-pulse`}></div>
              
              {loading ? (
                <div className="space-y-8 relative z-10">
                  <div className="flex justify-center">
                    <div className="w-32 h-32 bg-gradient-to-br from-zinc-800 to-zinc-900 rounded-full animate-pulse"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-12 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-xl animate-pulse max-w-md mx-auto"></div>
                    <div className="h-32 bg-gradient-to-r from-zinc-800 to-zinc-900 rounded-xl animate-pulse"></div>
                  </div>
                </div>
              ) : (
                <>
                  {/* Icon */}
                  <div className="text-8xl mb-8 animate-bounce" style={{ animationDuration: '3s' }} aria-hidden="true">
                    {expertiseContent[activeTag].icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
                    {expertiseContent[activeTag].title}
                  </h3>

                  {/* Description */}
                  <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-3xl mx-auto">
                    {expertiseContent[activeTag].description}
                  </p>

                  {/* Skills Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {expertiseContent[activeTag].skills.map((skill, index) => (
                      <div 
                        key={skill}
                        className="group relative p-6 bg-gradient-to-br from-zinc-900/50 to-black/50 rounded-xl border border-zinc-800 hover:border-yellow-500 transition-all duration-500 hover:scale-105 cursor-pointer focus-within:ring-2 focus-within:ring-yellow-500 focus:outline-none"
                        tabIndex="0"
                        role="button"
                        aria-label={`Learn more about ${skill}`}
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className={`absolute inset-0 ${expertiseContent[activeTag].gradient.replace('from-', 'bg-gradient-to-r from-')} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                        <p className="text-gray-300 font-bold text-lg group-hover:text-white transition-colors relative z-10">
                          {skill}
                        </p>
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-yellow-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Tools Section */}
        <div className="mt-32">
          <div className="text-center mb-12">
            <p className="text-gray-500 text-sm font-medium mb-2 uppercase tracking-wider">TECHNOLOGY STACK</p>
            <h3 className="text-3xl md:text-4xl font-black text-white">Tools & <GradientText>Technologies</GradientText></h3>
          </div>
          
          {/* Creative Tools */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <Palette className="w-6 h-6 text-yellow-500" />
              <h4 className="text-xl font-bold text-white">Design & Development</h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {['Figma', 'VS Code', 'Photoshop', 'Illustrator', 'After Effects'].map((tool, i) => (
                <div 
                  key={tool}
                  className="group p-6 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-2xl hover:border-yellow-500/50 transition-all duration-500 hover:scale-105 cursor-pointer"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-500">🛠️</div>
                  <span className="text-gray-300 font-medium group-hover:text-yellow-400 transition-colors">
                    {tool}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Development Environment */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Terminal className="w-6 h-6 text-cyan-500" />
              <h4 className="text-xl font-bold text-white">Development Stack</h4>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {[
                { name: 'React', icon: '⚛️' },
                { name: 'Node.js', icon: '🚀' },
                { name: 'TypeScript', icon: '📘' },
                { name: 'MySQL', icon: '🗄️' },
                { name: 'Git', icon: '📦' }
              ].map((tool, i) => (
                <div 
                  key={tool.name}
                  className="group p-6 bg-gradient-to-br from-zinc-900 to-black border border-zinc-800 rounded-2xl hover:border-cyan-500/50 transition-all duration-500 hover:scale-105 cursor-pointer"
                  style={{ animationDelay: `${i * 100 + 200}ms` }}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-500">{tool.icon}</div>
                  <span className="text-gray-300 font-medium group-hover:text-cyan-400 transition-colors">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const WebDevelopment = () => {
  const [hoveredProject, setHoveredProject] = useState(null);

  return (
    <section id="project" className="relative py-20 md:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-black to-zinc-950"></div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.02]" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 border border-yellow-500/20 rounded-full mb-6">
            <Terminal className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm font-bold tracking-wider">PORTFOLIO</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            Featured <GradientText>Projects</GradientText>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my recent work in web development and full-stack solutions
          </p>
        </div>

        {/* Tech Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['All', 'React', 'Full-Stack', 'PHP', 'UI/UX'].map((tech, i) => (
            <button
              key={tech}
              className={`px-5 py-2.5 rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 ${
                i === 0
                  ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-lg shadow-yellow-500/25'
                  : 'bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 text-gray-300 hover:text-yellow-400 hover:border-yellow-500/50'
              }`}
            >
              {tech}
            </button>
          ))}
        </div>

        {/* Projects Grid - Adjusted to 2 columns for better visibility */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {webProjects.map((project, index) => (
            <div
              key={project.id}
              className="animate-fadeIn"
              style={{ animationDelay: `${index * 100}ms` }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="text-center mt-16">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 rounded-xl text-white font-bold hover:border-yellow-500 transition-all duration-500 hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-500/50">
            <span className="relative z-10 flex items-center gap-3">
              View All Projects
              <Rocket className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/0 via-yellow-500/5 to-yellow-500/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      setToast('Message sent successfully! I will get back to you soon.');
      setEmail('');
      setMessage('');
      setLoading(false);
    }, 1500);
  };

  return (
    <footer id="contact" className="relative bg-gradient-to-b from-black to-zinc-950 pt-20 md:pt-32 pb-12 overflow-hidden">
      {/* Animated border top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-500 via-cyan-500 to-purple-500"></div>
      
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5" aria-hidden="true">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, #3b82f6 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 px-6 py-2 bg-gradient-to-r from-yellow-500/10 to-cyan-500/10 border border-yellow-500/20 rounded-full mb-6">
            <Mail className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm font-bold tracking-wider">GET IN TOUCH</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6">
            Let's Build <GradientText>Together</GradientText>
          </h2>
          
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Have a project in mind? Let's collaborate and create something amazing.
          </p>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="group">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full px-6 py-4 bg-gradient-to-r from-zinc-900/50 to-black/50 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 backdrop-blur-sm group-hover:border-yellow-500/50 transition-all"
                  required
                  aria-label="Your email address"
                />
              </div>
              <div className="group">
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full px-6 py-4 bg-gradient-to-r from-zinc-900/50 to-black/50 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 backdrop-blur-sm group-hover:border-yellow-500/50 transition-all"
                  required
                  aria-label="Message subject"
                />
              </div>
            </div>
            <div className="group">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your message"
                rows="5"
                className="w-full px-6 py-4 bg-gradient-to-r from-zinc-900/50 to-black/50 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/50 backdrop-blur-sm resize-none group-hover:border-yellow-500/50 transition-all"
                required
                aria-label="Your message"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="group relative w-full md:w-auto px-12 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold rounded-xl hover:from-yellow-600 hover:to-yellow-700 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-yellow-500/50 overflow-hidden"
              aria-label="Send message"
            >
              <span className="relative z-10 flex items-center justify-center gap-3">
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Rocket className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </>
                )}
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </button>
          </form>

          {/* Social Links */}
          <div className="flex justify-center gap-4 mb-12">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-14 h-14 rounded-xl bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 flex items-center justify-center text-gray-400 hover:text-yellow-400 hover:border-yellow-500 transition-all duration-500 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  aria-label={link.ariaLabel}
                >
                  <Icon className="w-6 h-6" />
                  <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-zinc-800/50 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <a 
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:rounded-xl p-2 group"
              aria-label="Back to top"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-cyan-500 flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                  <Code className="w-6 h-6 text-black" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500 to-cyan-500 rounded-xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
              </div>
              <div className="text-left">
                <span className="text-2xl font-black text-white block">
                  ST<span className="bg-gradient-to-r from-yellow-400 to-cyan-400 bg-clip-text text-transparent">0</span>WNEYY
                </span>
                <span className="text-gray-500 text-sm">Full-Stack Developer</span>
              </div>
            </a>

            <div className="flex items-center gap-4 text-gray-500 text-sm">
              <a 
                href="mailto:ethancraig005@gmail.com" 
                className="hover:text-yellow-500 transition-colors flex items-center gap-2 focus:outline-none focus:text-yellow-500 p-2 rounded-lg hover:bg-zinc-900/50"
                aria-label="Send email to ethancraig005@gmail.com"
              >
                <Mail className="w-4 h-4" />
                ethancraig005@gmail.com
              </a>
            </div>

            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} ST0WNEYY. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
      
      {/* Custom CSS for animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(12deg);
          }
          50% {
            transform: translateY(-20px) rotate(12deg);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
          opacity: 0;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-black to-zinc-950 flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <div className="w-24 h-24 border-4 border-yellow-500/30 border-t-yellow-500 rounded-full animate-spin"></div>
            <Code className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-yellow-500 animate-pulse" />
          </div>
          <div className="space-y-2">
            <p className="text-gray-400 text-sm font-medium tracking-wider">LOADING PORTFOLIO</p>
            <div className="w-48 h-1 bg-gradient-to-r from-yellow-500/20 via-yellow-500 to-yellow-500/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-yellow-500 to-cyan-500 animate-[loading_1.2s_ease-in-out_infinite]"
                style={{ width: '30%' }}
              ></div>
            </div>
          </div>
          <style jsx>{`
            @keyframes loading {
              0%, 100% { transform: translateX(-100%); }
              50% { transform: translateX(300%); }
            }
          `}</style>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white" lang="en">
      <FloatingParticles count={30} />
      <Header />
      <main>
        <Hero />
        <WorkExpertise />
        <WebDevelopment />
        <Footer />
      </main>
      
      {/* Skip to main content link */}
      <a 
        href="#main" 
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 bg-gradient-to-r from-yellow-500 to-cyan-500 text-black px-6 py-3 rounded-xl font-bold z-50 transition-all duration-300 hover:scale-105"
      >
        Skip to main content
      </a>
      
      <div id="main" tabIndex="-1" className="sr-only"></div>
    </div>
  );
}