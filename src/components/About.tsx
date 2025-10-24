import { Code, Palette, Rocket, Users, Award, Lightbulb, Target, Heart } from 'lucide-react'

export default function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code following industry best practices and modern standards.',
      color: 'from-professional-blue to-professional-blue-light',
      glow: 'glow-blue'
    },
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Creating visually stunning interfaces with attention to detail, user experience, and modern design trends.',
      color: 'from-professional-blue-light to-professional-blue-dark',
      glow: 'glow-blue'
    },
    {
      icon: Rocket,
      title: 'Performance',
      description: 'Optimizing applications for speed, accessibility, and exceptional user experience across all devices.',
      color: 'from-professional-blue-dark to-professional-blue',
      glow: 'glow-blue'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working effectively in teams, communicating with stakeholders, and contributing to open-source projects.',
      color: 'from-professional-blue to-professional-blue-light',
      glow: 'glow-blue'
    }
  ]

  const achievements = [
    { icon: Award, label: 'Projects Completed', value: '10', color: 'text-professional-blue' },
    { icon: Lightbulb, label: 'Technologies Mastered', value: '15+', color: 'text-professional-blue-light' },
    { icon: Target, label: 'Years Experience', value: '2+', color: 'text-professional-blue-dark' },
    { icon: Heart, label: 'Happy Clients', value: '5', color: 'text-professional-blue' }
  ]

  return (
    <section id="about" className="section-padding bg-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 right-10 w-40 h-40 bg-gradient-to-br from-gray-800/30 to-gray-700/30 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-10 w-32 h-32 bg-gradient-to-br from-blue-900/20 to-gray-800/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-professional-blue/20 to-professional-blue-light/20 backdrop-blur-sm border border-professional-blue/30 text-professional-blue rounded-full text-lg font-semibold animate-fade-in glow-blue">
              👨‍💻 About Samad Ali
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="gradient-text">Passionate</span>
            <br />
            <span className="text-white">Frontend Developer</span>
          </h2>

          <p className="text-2xl md:text-3xl text-white/90 max-w-4xl mx-auto animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            I am a <span className="text-professional-blue font-bold">Frontend Developer</span> from Karachi, Pakistan,
            specializing in <span className="text-professional-blue-light font-bold">React.js, Next.js, and TypeScript</span>.
            I build modern, responsive web applications with clean code and exceptional user experiences.
          </p>
        </div>

        {/* Achievement stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center p-6 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 hover:border-professional-blue/30 transition-all duration-300 hover:scale-105 hover-lift">
              <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${achievement.color.replace('text-', 'from-').replace('-400', '/20 to-').replace('-400', '/10')} rounded-2xl flex items-center justify-center`}>
                <achievement.icon size={32} className={`${achievement.color} animate-pulse-slow`} />
              </div>
              <div className={`text-3xl font-bold ${achievement.color} mb-2 animate-scale-up`}>{achievement.value}</div>
              <div className="text-white/70 font-medium">{achievement.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="animate-slide-right">
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-professional-blue to-professional-blue-light rounded-full animate-pulse"></span>
                My Journey & Expertise
              </h3>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                With 2+ years of experience in frontend development, I specialize in creating modern web applications using React.js, Next.js, and TypeScript. I focus on writing clean, maintainable code and delivering exceptional user experiences.
              </p>
              <p className="text-white/80 leading-relaxed text-lg mb-6">
                My expertise includes modern CSS frameworks like Tailwind CSS, responsive design, API integration, and performance optimization. I'm passionate about staying updated with the latest technologies and best practices.
              </p>
              <p className="text-white/80 leading-relaxed text-lg">
                I enjoy collaborating on challenging projects and contributing to the developer community through open-source contributions and knowledge sharing.
              </p>
            </div>

            {/* Tech stack with vibrant styling */}
            <div className="animate-slide-right" style={{ animationDelay: '0.4s' }}>
              <h4 className="text-xl font-bold text-white mb-4">Core Technologies</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'React.js', color: 'bg-gradient-to-r from-professional-blue to-professional-blue-light' },
                  { name: 'Next.js', color: 'bg-gradient-to-r from-professional-blue-light to-professional-blue-dark' },
                  { name: 'TypeScript', color: 'bg-gradient-to-r from-professional-blue-dark to-professional-blue' },
                  { name: 'JavaScript ES6+', color: 'bg-gradient-to-r from-professional-blue to-professional-blue-light' },
                  { name: 'Tailwind CSS', color: 'bg-gradient-to-r from-professional-blue-light to-professional-blue-dark' },
                  { name: 'Bootstrap', color: 'bg-gradient-to-r from-professional-blue-dark to-professional-blue' }
                ].map((tech, index) => (
                  <span
                    key={tech.name}
                    className={`px-4 py-2 ${tech.color} text-white rounded-full text-sm font-semibold hover:scale-105 transition-all duration-300 hover:shadow-lg animate-fade-in`}
                    style={{ animationDelay: `${0.5 + index * 0.1}s` }}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 animate-slide-left" style={{ animationDelay: '0.6s' }}>
            {highlights.map((item, index) => (
              <div
                key={index}
                className={`p-8 bg-gradient-to-br ${item.color} bg-opacity-10 backdrop-blur-sm rounded-3xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105 hover-lift group ${item.glow}`}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-12`}>
                  <item.icon size={32} className="text-white" />
                </div>
                <h4 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-all duration-300">
                  {item.title}
                </h4>
                <p className="text-white/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center mt-20 animate-fade-in" style={{ animationDelay: '0.8s' }}>
          <div className="inline-block p-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-3xl border border-white/20">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to work together? 🚀
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl">
              Let's create something amazing! I'm always excited to take on new projects and collaborate with passionate people.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="btn-primary">Get In Touch</a>
              <a href="#projects" className="btn-secondary">View My Work</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
