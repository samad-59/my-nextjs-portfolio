'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, Send, Github, Linkedin, MessageCircle, MapPinIcon, PhoneIcon } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage('')

    try {
      const response = await fetch('https://formspree.io/f/xdkddnza', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitMessage('Message sent successfully!')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitMessage('Failed to send message. Please try again.')
      }
    } catch (error) {
      setSubmitMessage('An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'Samadalilund@gmail.com',
      href: 'mailto:Samadalilund@gmail.com',
      color: 'text-professional-blue'
    },
    {
      icon: PhoneIcon,
      title: 'WhatsApp',
      value: '+92 320 0238593',
      href: 'https://wa.me/923200238593',
      color: 'text-professional-blue-light'
    },
    {
      icon: MapPinIcon,
      title: 'Location',
      value: 'Karachi, Pakistan',
      href: '#',
      color: 'text-professional-blue-dark'
    }
  ]

  return (
    <section id="contact" className="section-padding bg-black relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-48 h-48 bg-gradient-to-br from-gray-800/20 to-gray-700/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 left-20 w-40 h-40 bg-gradient-to-br from-blue-900/15 to-gray-800/15 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-gray-700/20 to-blue-900/20 rounded-full blur-2xl animate-pulse-slow"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="mb-6 animate-fade-in">
            <span className="inline-block px-6 py-3 bg-gradient-to-r from-professional-blue/20 to-professional-blue-light/20 backdrop-blur-sm border border-professional-blue/30 text-professional-blue rounded-full text-lg font-semibold glow-blue animate-pulse-slow">
              📬 Get In Touch
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            <span className="gradient-text">Let's</span>
            <br />
            <span className="text-white">Connect</span>
          </h2>

          <p className="text-2xl text-white/90 max-w-4xl mx-auto animate-slide-up leading-relaxed" style={{ animationDelay: '0.2s' }}>
            Have a <span className="text-professional-blue font-bold">project in mind</span> or want to
            <span className="text-professional-blue-light font-bold"> collaborate</span>? I'd love to hear from you!
            Let's create something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8 animate-slide-right">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-8 bg-gradient-to-b from-professional-blue to-professional-blue-light rounded-full animate-pulse"></span>
                Let's Start a Conversation
              </h3>
              <p className="text-white/80 mb-8 text-lg leading-relaxed">
                I'm always interested in new opportunities and exciting projects. Whether you have a question,
                want to collaborate, or just want to say hi, feel free to reach out! I'm passionate about
                creating exceptional digital experiences and would love to work with you.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-6 p-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all duration-300 hover:scale-105">
                  <div className={`w-16 h-16 bg-gradient-to-br ${info.color.replace('text-', 'from-').replace('-400', '/20 to-').replace('-400', '/10')} rounded-2xl flex items-center justify-center ${info.color.replace('text-', 'glow-').replace('-400', '')}`}>
                    <info.icon size={28} className="text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-lg">{info.title}</h4>
                    <a
                      href={info.href}
                      className={`text-white/70 hover:${info.color} transition-colors duration-300 text-lg`}
                      target={info.href.startsWith('http') ? '_blank' : undefined}
                      rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced social links */}
            <div className="pt-8">
              <h4 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-6 bg-gradient-to-b from-professional-blue to-professional-blue-light rounded-full"></span>
                Follow My Journey
              </h4>
              <div className="flex space-x-6">
                <a
                  href="https://www.linkedin.com/in/samad-ali-97197127a/"
                  className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.3s' }}
                >
                  <Linkedin size={32} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
                <a
                  href="https://github.com/samad-59"
                  className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-professional-blue-light/20 hover:border-professional-blue-light/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.4s' }}
                >
                  <Github size={32} className="text-white group-hover:text-professional-blue-light transition-colors" />
                </a>
                <a
                  href="mailto:Samadalilund@gmail.com"
                  className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-professional-blue/20 hover:border-professional-blue/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  style={{ animationDelay: '0.5s' }}
                >
                  <Mail size={32} className="text-white group-hover:text-professional-blue transition-colors" />
                </a>
                <a
                  href="https://wa.me/923200238593"
                  className="p-4 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 hover:bg-professional-blue-light/20 hover:border-professional-blue-light/50 transition-all duration-300 hover:scale-110 hover:rotate-12 glow-blue group animate-fade-in"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ animationDelay: '0.6s' }}
                >
                  <MessageCircle size={32} className="text-white group-hover:text-professional-blue-light transition-colors" />
                </a>
              </div>
            </div>

            {/* Availability status */}
            <div className="p-6 bg-gradient-to-r from-professional-blue/10 to-professional-blue-light/10 backdrop-blur-sm rounded-2xl border border-professional-blue/20 animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-professional-blue rounded-full animate-pulse"></div>
                <span className="text-professional-blue font-bold text-lg">Available for Projects</span>
              </div>
              <p className="text-white/80">
                I'm currently accepting new projects and collaborations. Let's discuss your ideas!
              </p>
            </div>
          </div>

          {/* Enhanced Contact Form */}
          <div className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 animate-slide-left" style={{ animationDelay: '0.4s' }}>
            <h3 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
              <span className="w-2 h-8 bg-gradient-to-b from-professional-blue to-professional-blue-light rounded-full"></span>
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-lg font-semibold text-white mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-professional-blue/50 focus:border-professional-blue/50 transition-all duration-300 text-white placeholder-white/50 text-lg"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-lg font-semibold text-white mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-professional-blue/50 focus:border-professional-blue/50 transition-all duration-300 text-white placeholder-white/50 text-lg"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-lg font-semibold text-white mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-professional-blue/50 focus:border-professional-blue/50 transition-all duration-300 text-white placeholder-white/50 text-lg"
                  placeholder="What's this about?"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-lg font-semibold text-white mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-professional-blue/50 focus:border-professional-blue/50 transition-all duration-300 text-white placeholder-white/50 text-lg resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full flex items-center justify-center gap-3 text-lg py-4 group disabled:opacity-50"
              >
                <Send size={24} className="group-hover:animate-bounce" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <span className="group-hover:animate-pulse">🚀</span>
              </button>

              {submitMessage && (
                <p className={`text-center mt-4 ${submitMessage.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
                  {submitMessage}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center mt-20 animate-fade-in" style={{ animationDelay: '1s' }}>
          <div className="inline-block p-6 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm rounded-2xl border border-white/20">
            <p className="text-white/80 mb-4">
              Thank you for visiting my portfolio! I'm excited to work with you on your next project.
            </p>
            <div className="flex items-center justify-center gap-2 text-professional-blue">
              <span className="font-semibold">Made with</span>
              <span className="animate-pulse">❤️</span>
              <span className="font-semibold">using React & Next.js</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
