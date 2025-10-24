'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowDown, Download, Github, Linkedin, Mail, MessageCircle, Code, Palette, Zap } from 'lucide-react'

export default function Hero() {
  const [imageError, setImageError] = useState(false)

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 pt-20">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 opacity-95"></div>

      {/* Animated floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-professional-blue to-professional-blue-light rounded-full opacity-20 animate-float"></div>
      <div className="absolute top-40 right-20 w-24 h-24 bg-gradient-to-br from-professional-blue-light to-professional-blue-dark rounded-full opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-32 left-20 w-20 h-20 bg-gradient-to-br from-professional-blue to-professional-blue-dark rounded-full opacity-25 animate-float" style={{ animationDelay: '4s' }}></div>
      <div className="absolute bottom-20 right-10 w-28 h-28 bg-gradient-to-br from-professional-blue-light to-professional-blue rounded-full opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>

      {/* Additional decorative elements */}
      <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-professional-blue rounded-full animate-pulse-slow opacity-60"></div>
      <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-professional-blue-light rounded-full animate-bounce-slow opacity-70"></div>
      <div className="absolute top-1/2 left-1/6 w-1 h-1 bg-professional-blue-dark rounded-full animate-pulse-slow opacity-50" style={{ animationDelay: '1s' }}></div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] xl:grid-cols-[400px_1fr] gap-8 lg:gap-12 items-center min-h-[400px]">
          <div className="mb-8 animate-fade-in">
            <div className="w-72 h-72 lg:w-[350px] lg:h-[350px] xl:w-[400px] xl:h-[400px] mx-auto lg:mx-0 mb-6 lg:mb-0 rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
              {!imageError ? (
                <img
                  src="/samad-professional.jpg"
                  alt="Samad Ali - Frontend Developer Portfolio Photo"
                  className="w-full h-full object-cover object-[center_40%]" style={{ objectPosition: 'center 40%' }}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-professional-blue to-professional-blue-dark flex items-center justify-center">
                  <span className="text-6xl text-white">👨‍💻</span>
                </div>
              )}
            </div>
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-professional-blue/20 to-professional-blue-light/20 backdrop-blur-sm border border-professional-blue/30 text-professional-blue rounded-full text-lg font-semibold glow-blue animate-pulse-slow">
              🚀 Welcome to my professional portfolio
            </span>
          </div>

          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 leading-tight">
              <span className="rainbow-text">Frontend</span>
              <br />
              <span className="gradient-text">Developer</span>
            </h1>

            <div className="flex items-center justify-center lg:justify-start mb-6">
              <div className="w-20 h-1 bg-gradient-to-r from-professional-blue via-professional-blue-light to-professional-blue-dark rounded-full mr-4"></div>
              <span className="text-xl lg:text-2xl font-bold text-white">Samad Ali</span>
              <div className="w-20 h-1 bg-gradient-to-r from-professional-blue-dark via-professional-blue-light to-professional-blue rounded-full ml-4"></div>
            </div>

            <p className="text-lg md:text-2xl lg:text-3xl text-white mb-8 max-w-2xl lg:max-w-none leading-relaxed">
              I craft <span className="text-professional-blue font-semibold">exceptional web experiences</span> with modern technologies,
              turning <span className="text-professional-blue-light font-semibold">ideas into reality</span> through clean code and creative design.
            </p>

            {/* Tech stack badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-10 animate-slide-up" style={{ animationDelay: '0.4s' }}>
              {['React.js', 'Next.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'HTML/CSS', 'Bootstrap', 'JSX', 'jQuery'].map((tech, index) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white font-medium hover:bg-white/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-105 hover:glow-blue"
                  style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
              <Link href="#projects" className="btn-primary flex items-center gap-3 group">
                <Code size={24} className="group-hover:animate-wiggle" />
                View My Work
                <ArrowDown size={20} className="group-hover:animate-bounce" />
              </Link>
              <a href="/Samad-Ali-CV.html" download className="btn-secondary flex items-center gap-3 group">
                <Download size={20} className="group-hover:animate-bounce" />
                Download CV
              </a>
            </div>

            {/* Enhanced social links */}
            <div className="flex justify-center lg:justify-start space-x-8 mt-16 animate-slide-up" style={{ animationDelay: '0.8s' }}>
              <a
                href="https://www.linkedin.com/in/samad-ali-97197127a/"
                className="p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={28} className="text-white group-hover:text-professional-blue transition-colors" />
              </a>
              <a
                href="https://github.com/samad-59"
                className="p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue-light/20 hover:border-professional-blue-light/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={28} className="text-white group-hover:text-professional-blue-light transition-colors" />
              </a>
              <a
                href="mailto:Samadalilund@gmail.com"
                className="p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Mail size={28} className="text-white group-hover:text-professional-blue transition-colors" />
              </a>
              <a
                href="https://wa.me/923200238593"
                className="p-4 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={28} className="text-white group-hover:text-professional-blue transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>

      {/* Floating code symbols */}
      <div className="absolute top-1/4 right-8 text-professional-blue/20 animate-float" style={{ animationDelay: '3s' }}>
        <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
        </svg>
      </div>
      <div className="absolute bottom-1/4 left-8 text-professional-blue-light/20 animate-float" style={{ animationDelay: '5s' }}>
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      </div>
      <div className="absolute top-1/2 left-4 text-professional-blue-dark/20 animate-float" style={{ animationDelay: '1.5s' }}>
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 9l2 2c2.88-2.88 6.79-2.88 9.67 0l-2.84 2.84c-.78-.78-2.05-.78-2.83 0L1 9zm22 0l-6 6-2.83-2.83c-.78-.78-2.05-.78-2.83 0C10.21 14.3 6.3 14.3 3.42 11.42L1 9l6-6c2.88 2.88 6.79 2.88 9.67 0L19 5.27c.61.61 1.39 1.13 2.83.7l-2.83 2.83z"/>
        </svg>
      </div>
    </section>
  )
}
