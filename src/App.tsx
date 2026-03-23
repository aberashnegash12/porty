import { useState } from 'react';
import { Github, Mail, Phone, MapPin, ExternalLink, Code2, BrainCircuit, Database, Layout, GraduationCap, ShoppingCart, School, UserRound, Send, Award, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const navLinks = [
    { name: 'Experience', href: '#experience' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Projects', href: '#projects' },
  ];

  const projects = [
    {
      title: "Yehulachin Machinery Hub",
      desc: "A full-stack machinery management platform designed for the Ethiopian market using React and Spring Boot.",
      icon: <Layout className="text-cyan-500" size={24} />,
      tags: ["React", "Spring Boot", "MySQL"]
    },
    {
      title: "E-Commerce Platform",
      desc: "A modern digital storefront featuring secure payments, cart management, and a Laravel-powered admin dashboard.",
      icon: <ShoppingCart className="text-emerald-500" size={24} />,
      tags: ["Laravel", "Tailwind CSS", "React"]
    },
    {
      title: "School Management System",
      desc: "An automated system for student registration, grading, and attendance tracking with a focused UX.",
      icon: <School className="text-blue-500" size={24} />,
      tags: ["Python", "Django", "PostgreSQL"]
    },
    {
      title: "Personal Portfolio",
      desc: "A high-performance portfolio site built with Vite, featuring motion glassmorphism and accessibility optimization.",
      icon: <UserRound className="text-purple-500" size={24} />,
      tags: ["Vite", "Framer Motion", "TypeScript"]
    }
  ];

  const certificates = [
    { title: "Full-Stack Web Development", issuer: "Udemy / Coursera", date: "2025" },
    { title: "Deep Learning Specialization", issuer: "DeepLearning.AI", date: "2024" },
    { title: "Advanced React & Next.js", issuer: "Meta", date: "2025" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Lena
          </span>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8 text-sm font-medium items-center">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="hover:text-cyan-400 transition-colors">{link.name}</a>
            ))}
            <a href="#contact" className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-all text-sm font-bold">Contact</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            type="button"
            className="md:hidden text-slate-200 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-900 border-b border-slate-800 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map(link => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-medium hover:text-cyan-400"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#contact" 
                  onClick={() => setIsMenuOpen(false)}
                  className="w-full text-center py-3 bg-cyan-600 text-white rounded-xl font-bold"
                >
                  Contact Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-24 md:pt-40 pb-20">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-24 md:mb-32"
        >
          <h2 className="text-cyan-500 font-mono mb-4 text-xs md:text-sm tracking-widest uppercase">Software Engineer</h2>
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black mb-6 tracking-tight leading-[1.1]">
            ABERASH <br /> <span className="text-slate-500">NEGASH</span>
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-slate-400 leading-relaxed mb-8">
            Specializing in <span className="text-white font-medium">Full-Stack Development</span> and <span className="text-white font-medium">AI Systems</span>. 
            Currently building scalable solutions and deep learning pipelines in Addis Ababa.
          </p>
          <div className="flex flex-wrap gap-3 md:gap-4">
            <div className="flex items-center gap-2 text-xs md:text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <MapPin size={14} className="text-cyan-500" /> Addis Ababa
            </div>
            <div className="flex items-center gap-2 text-xs md:text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <Mail size={14} className="text-cyan-500" /> aberashnegash12@gmail.com
            </div>
          </div>
        </motion.section>

        {/* Skills Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24 md:mb-32">
          <motion.div {...fadeIn} className="md:col-span-2 p-6 md:p-8 bg-slate-900/50 border border-slate-800 rounded-3xl">
            <div className="flex items-center gap-4 mb-4">
               <Code2 className="text-cyan-500" size={28} />
               <Database className="text-blue-500" size={24} />
               <h3 className="text-xl font-bold">Core Tech Stack</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {['React.js', 'Spring Boot', 'Laravel', 'Python', 'Tailwind CSS', 'MySQL'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-800 rounded-md text-[10px] md:text-xs font-mono">{skill}</span>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="p-6 md:p-8 bg-cyan-600/10 border border-cyan-500/20 rounded-3xl">
            <BrainCircuit className="text-cyan-400 mb-4" size={28} />
            <h3 className="text-xl font-bold mb-2 text-white">AI Specialties</h3>
            <p className="text-sm text-slate-400">CNN-LSTM-CTC, YOLOv5, and Amharic OCR pipelines.</p>
          </motion.div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="mb-24 md:mb-32 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div {...fadeIn}>
            <h2 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-4">
              Experience <div className="h-px bg-slate-800 flex-grow" />
            </h2>
            <div className="space-y-10">
              {[{ role: "Software Engineering Intern", company: "Ethiopian AI Institute (EAII)", period: "2024", desc: "Developed Amharic text recognition using deep learning." },
                { role: "Software Engineering Intern", company: "INSA", period: "2024", desc: "Built responsive web apps using React.js and Spring Boot." }
              ].map((job, i) => (
                <div key={i} className="relative pl-8 border-l border-slate-800 group">
                  <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-slate-800 rounded-full group-hover:bg-cyan-500 transition-colors" />
                  <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-widest">{job.period}</span>
                  <h3 className="text-lg md:text-xl font-bold mt-1">{job.role}</h3>
                  <p className="text-slate-400 text-sm mb-2">{job.company}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{job.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
            <h2 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-4">
              Education <div className="h-px bg-slate-800 flex-grow" />
            </h2>
            <div className="p-6 md:p-8 bg-slate-900/30 border border-slate-800 rounded-3xl group">
              <GraduationCap className="text-cyan-500 mb-4" size={32} />
              <h3 className="text-xl font-bold">B.Sc. in Software Engineering</h3>
              <p className="text-slate-400 italic mb-4 text-sm">Wachemo University</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                Graduated with honors and deep hands-on experience in full-stack engineering and AI.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Certificates Grid */}
        <section id="certificates" className="mb-24 md:mb-32">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-4">
            Certifications <div className="h-px bg-slate-800 flex-grow" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certificates.map((cert, i) => (
              <motion.div key={i} {...fadeIn} className="p-5 bg-slate-900/40 border border-slate-800 rounded-2xl flex items-start gap-4">
                <Award size={20} className="text-cyan-500 mt-1 shrink-0" />
                <div>
                  <h3 className="font-bold text-sm text-slate-100">{cert.title}</h3>
                  <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-tight">{cert.issuer} • {cert.date}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="mb-24 md:mb-32">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 flex items-center gap-4">
            Projects <div className="h-px bg-slate-800 flex-grow" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div key={index} {...fadeIn} className="p-6 md:p-8 bg-slate-900/40 border border-slate-800 rounded-3xl group">
                <div className="mb-4 p-3 bg-slate-950 w-fit rounded-2xl border border-slate-800 group-hover:border-cyan-500/50 transition-colors">
                  {project.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-800/50 px-2 py-1 rounded">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button type="button" className="text-xs font-bold text-cyan-500 flex items-center gap-1">Live Demo <ExternalLink size={12} /></button>
                  <button type="button" className="text-xs font-bold text-slate-400 flex items-center gap-1">Source <Github size={12} /></button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-12">
          <motion.div {...fadeIn} className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">Let's <span className="text-cyan-500">connect</span>.</h2>
                <p className="text-slate-400 mb-8 text-sm md:text-base">Looking for opportunities in full-stack or AI development.</p>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center gap-4 text-slate-300"><Mail size={16} className="text-cyan-500" /> aberashnegash12@gmail.com</div>
                  <div className="flex items-center gap-4 text-slate-300"><Phone size={16} className="text-cyan-500" /> +251 907 369 600</div>
                </div>
              </div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Name" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 text-sm focus:border-cyan-500 outline-none transition-colors" />
                  <input type="email" placeholder="Email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 text-sm focus:border-cyan-500 outline-none transition-colors" />
                </div>
                <textarea rows={4} placeholder="Message" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-3 text-sm focus:border-cyan-500 outline-none transition-colors resize-none" />
                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2">Send <Send size={16} /></button>
              </form>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="pt-12 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-[10px] md:text-xs mb-4 uppercase tracking-widest">Aberash Negash © 2026</p>
          <div className="flex justify-center gap-5">
            <a href="https://github.com" className="text-slate-400 hover:text-white" aria-label="GitHub"><Github size={18} /></a>
            <a href="mailto:aberashnegash12@gmail.com" className="text-slate-400 hover:text-white" aria-label="Mail"><Mail size={18} /></a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;