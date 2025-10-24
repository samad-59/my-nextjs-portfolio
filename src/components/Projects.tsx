import { ExternalLink, Github, Calendar, Users, Star, TrendingUp, Zap, Code2 } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'SpeedyFundsNow',
      description: 'Modern crowdfunding platform with React.js, Node.js, MongoDB, and Stripe for secure payments.',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe', 'Express.js'],
      githubUrl: 'https://github.com/samad-59/speedyfundsnow',
      liveUrl: 'https://speedyfundsnow.vercel.app',
      date: '2024',
      team: 'Solo Project',
      gradient: 'from-professional-blue-dark to-professional-blue',
      icon: '🚀'
    },
    {
      id: 2,
      title: 'iCreativeZ Website Redesign',
      description: 'Creative agency website redesign with Next.js, TypeScript, and Framer Motion.',
      technologies: ['Next.js', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
      githubUrl: 'https://github.com/samad-59/icreativez-redesign',
      liveUrl: 'https://icreativez-redesign.vercel.app',
      date: '2024',
      team: 'Solo Project',
      gradient: 'from-professional-blue to-professional-blue-light',
      icon: '🎨'
    },
    {
      id: 3,
      title: 'E-Commerce Dashboard',
      description: 'Admin dashboard for e-commerce platform with real-time analytics, inventory management, and order tracking.',
      technologies: ['React.js', 'Chart.js', 'Firebase', 'Material-UI'],
      githubUrl: 'https://github.com/samad-59/ecommerce-dashboard',
      liveUrl: 'https://ecommerce-dashboard-demo.vercel.app',
      date: '2023',
      team: 'Team Project',
      gradient: 'from-professional-blue-light to-professional-blue-dark',
      icon: '📊'
    },
    {
      id: 4,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration.',
      technologies: ['Next.js', 'Socket.io', 'Prisma', 'PostgreSQL'],
      githubUrl: 'https://github.com/samad-59/taskmanager',
      liveUrl: 'https://taskmanager-app.vercel.app',
      date: '2023',
      team: 'Solo Project',
      gradient: 'from-professional-blue-dark to-professional-blue',
      icon: '✅'
    },
    {
      id: 5,
      title: 'Weather Dashboard',
      description: 'Responsive weather application with location-based forecasts, interactive maps, and beautiful data visualizations.',
      technologies: ['React.js', 'OpenWeather API', 'CSS3', 'PWA', 'jQuery'],
      githubUrl: 'https://github.com/samad-59/weather-app',
      liveUrl: 'https://weather-app-samad.vercel.app',
      date: '2023',
      team: 'Solo Project',
      gradient: 'from-professional-blue to-professional-blue-light',
      icon: '🌤️'
    },
    {
      id: 6,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with post scheduling, engagement tracking, and performance metrics.',
      technologies: ['Vue.js', 'D3.js', 'Node.js', 'MongoDB'],
      githubUrl: 'https://github.com/samad-59/social-dashboard',
      liveUrl: 'https://social-dashboard-demo.vercel.app',
      date: '2023',
      team: 'Team Project',
      gradient: 'from-professional-blue-light to-professional-blue-dark',
      icon: '📱'
    }
  ]

  return (
    <section id="projects" className="section-padding bg-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-40 h-40 bg-gradient-to-br from-gray-800/20 to-gray-700/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-56 h-56 bg-gradient-to-br from-blue-900/15 to-gray-800/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 right-10 w-32 h-32 bg-gradient-to-br from-gray-700/20 to-blue-900/20 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-6 animate-fade-in">
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-professional-blue/20 to-professional-blue-light/20 backdrop-blur-sm border border-professional-blue/30 text-professional-blue rounded-full text-lg font-semibold glow-blue animate-pulse-slow">
              🚀 Featured Projects
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="gradient-text">Amazing</span>
            <br />
            <span className="text-white">Work</span>
          </h2>

          <p className="text-2xl text-white/90 max-w-4xl mx-auto animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            A showcase of my <span className="text-professional-blue font-bold">recent projects</span>, featuring
            <span className="text-professional-blue-light font-bold"> modern web applications</span> and creative solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className={`group relative bg-gradient-to-br from-professional-navy via-professional-navy-light to-professional-blue/20 bg-opacity-10 backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10 hover:border-professional-blue/30 transition-all duration-300 hover:scale-105 hover-lift animate-slide-up`}
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              {/* Project header with gradient border */}
              <div className={`gradient-border p-1 rounded-t-3xl`}>
                <div className="bg-gradient-to-br from-professional-navy/80 via-professional-navy-light/60 to-professional-blue/10 backdrop-blur-sm rounded-t-3xl p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-professional-blue to-professional-blue-dark rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                      {project.icon}
                    </div>
                    <div className="flex space-x-3">
                      <a
                        href={project.githubUrl}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github size={20} className="text-white" />
                      </a>
                      <a
                        href={project.liveUrl}
                        className="p-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={20} className="text-white" />
                      </a>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/80 transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-white/70 mb-6 leading-relaxed group-hover:text-white/90 transition-colors duration-300">
                    {project.description}
                  </p>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white text-sm font-medium hover:bg-white/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-105"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project info */}
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1 text-white/60">
                        <Calendar size={14} />
                        <span>{project.date}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-white/60">
                        <Users size={14} />
                        <span>{project.team}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1 text-professional-blue">
                      <Star size={14} className="fill-current" />
                      <span className="font-semibold">Featured</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>

              {/* Floating elements on hover */}
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                <div className="w-2 h-2 bg-professional-blue rounded-full animate-pulse"></div>
              </div>
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-x-2 group-hover:translate-x-0">
                <div className="w-1 h-1 bg-professional-blue-light rounded-full animate-bounce"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="inline-block p-8 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-3xl border border-white/20">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp size={32} className="text-professional-blue mr-3 animate-bounce-slow" />
              <Zap size={32} className="text-professional-blue-light animate-pulse-slow" />
              <Code2 size={32} className="text-professional-blue-dark ml-3 animate-bounce-slow" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to see more projects? 🚀
            </h3>
            <p className="text-white/80 mb-6 max-w-2xl">
              Check out my GitHub for more amazing projects and open-source contributions!
            </p>
            <a
              href="https://github.com/samad-59"
              className="btn-primary inline-flex items-center gap-3 group"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={24} className="group-hover:animate-wiggle" />
              Visit My GitHub
              <ExternalLink size={20} className="group-hover:animate-bounce" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
