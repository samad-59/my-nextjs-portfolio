import { Github, Linkedin, Mail, MessageCircle, Heart, Code, Zap } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative bg-black overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-gray-800/20 to-gray-700/20 rounded-full blur-2xl animate-float"></div>
        <div className="absolute bottom-10 right-10 w-24 h-24 bg-gradient-to-br from-blue-900/15 to-gray-800/15 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-gradient-to-br from-gray-700/20 to-blue-900/20 rounded-full blur-xl animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand section */}
          <div className="animate-fade-in">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-professional-blue to-professional-blue-light rounded-2xl flex items-center justify-center animate-pulse-slow">
                <Code size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">Samad Ali</h3>
                <p className="text-professional-blue-light font-medium">Frontend Developer</p>
              </div>
            </div>
            <p className="text-white/80 mb-6 leading-relaxed">
              Passionate about creating <span className="text-professional-blue font-semibold">stunning web experiences</span> with modern technologies.
              Always learning, always building, always innovating.
            </p>
            <div className="flex items-center gap-2 text-professional-blue">
              <div className="w-2 h-2 bg-professional-blue rounded-full animate-pulse"></div>
              <span className="font-semibold">Available for new projects</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-gradient-to-b from-professional-blue to-professional-blue-light rounded-full"></span>
              Quick Links
            </h4>
            <div className="space-y-4">
              {[
                { name: 'Home', href: '#home', emoji: '🏠' },
                { name: 'About', href: '#about', emoji: '👨‍💻' },
                { name: 'Skills', href: '#skills', emoji: '💡' },
                { name: 'Projects', href: '#projects', emoji: '🚀' },
                { name: 'Contact', href: '#contact', emoji: '📬' }
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-3 text-white/70 hover:text-white hover:translate-x-2 transition-all duration-300 group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                  <span className="font-medium">{item.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact & Social */}
          <div className="animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-6 bg-gradient-to-b from-professional-blue-light to-professional-blue-dark rounded-full"></span>
              Get In Touch
            </h4>

            <div className="space-y-4 mb-8">
              <a
                href="mailto:Samadalilund@gmail.com"
                className="flex items-center space-x-3 text-white/70 hover:text-professional-blue transition-colors duration-300 group"
              >
                <Mail size={18} className="group-hover:scale-110 transition-transform duration-300" />
                <span>Samadalilund@gmail.com</span>
              </a>
              <a
                href="https://wa.me/923200238593"
                className="flex items-center space-x-3 text-white/70 hover:text-professional-blue-light transition-colors duration-300 group"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={18} className="group-hover:scale-110 transition-transform duration-300" />
                <span>+92 320 0238593</span>
              </a>
              <div className="flex items-center space-x-3 text-white/70">
                <div className="w-2 h-2 bg-professional-blue rounded-full animate-pulse"></div>
                <span>Karachi, Pakistan</span>
              </div>
            </div>

            {/* Enhanced social links */}
            <div>
              <p className="text-white/70 mb-4 font-medium">Follow me on:</p>
              <div className="flex space-x-4">
                <a
                  href="https://www.linkedin.com/in/samad-ali-97197127a/"
                  className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.6s' }}
                >
                  <Linkedin size={24} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
                <a
                  href="https://github.com/samad-59"
                  className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.7s' }}
                >
                  <Github size={24} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
                <a
                  href="mailto:Samadalilund@gmail.com"
                  className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  style={{ animationDelay: '0.8s' }}
                >
                  <Mail size={24} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
                <a
                  href="https://wa.me/923200238593"
                  className="p-3 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.9s' }}
                >
                  <MessageCircle size={24} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tech stack footer */}
        <div className="border-t border-white/10 pt-8 mb-8 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="text-center">
            <p className="text-white/60 mb-4">Built with modern technologies:</p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'JavaScript',
                'HTML5', 'CSS3', 'Git', 'VS Code', 'Figma', 'Vercel'
              ].map((tech, index) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full text-white/70 text-sm hover:bg-professional-blue/10 hover:border-professional-blue/30 hover:text-white transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${1.1 + index * 0.05}s` }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center animate-fade-in" style={{ animationDelay: '1.5s' }}>
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex items-center gap-2 text-professional-blue">
              <span className="font-bold">© 2024 Samad Ali</span>
              <span className="animate-pulse">•</span>
              <span className="font-medium">Frontend Developer</span>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 text-white/60">
            <span>Made with</span>
            <Heart size={16} className="text-professional-blue animate-pulse fill-current" />
            <span>using React & Next.js</span>
            <span className="animate-pulse">•</span>
            <span className="flex items-center gap-1">
              <Zap size={14} className="text-professional-blue animate-bounce-slow" />
              <span>Always Learning</span>
            </span>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute bottom-8 right-8 opacity-20 animate-float" style={{ animationDelay: '3s' }}>
        <div className="w-8 h-8 bg-gradient-to-br from-professional-blue to-professional-blue-light rounded-full"></div>
      </div>
      <div className="absolute top-8 left-8 opacity-15 animate-float" style={{ animationDelay: '5s' }}>
        <div className="w-6 h-6 bg-gradient-to-br from-professional-blue-light to-professional-blue-dark rounded-full"></div>
      </div>
    </footer>
  )
}
