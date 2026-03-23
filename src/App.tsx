import { Github, Mail, Phone, MapPin, ExternalLink, Code2, BrainCircuit, Database, Layout, GraduationCap, ShoppingCart, School, UserRound, Send, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const App = () => {
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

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
      title: "Personal Portfolio v2",
      desc: "A high-performance portfolio site built with Vite, featuring motion glassmorphism and accessibility optimization.",
      icon: <UserRound className="text-purple-500" size={24} />,
      tags: ["Vite", "Framer Motion", "TypeScript"]
    }
  ];

  const certificates = [
    {
      title: "Full-Stack Web Development",
      issuer: "Udemy / Coursera",
      date: "2025",
      link: "#"
    },
    {
      title: "Deep Learning Specialization",
      issuer: "DeepLearning.AI",
      date: "2024",
      link: "#"
    },
    {
      title: "Advanced React & Next.js",
      issuer: "Meta",
      date: "2025",
      link: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-cyan-500/30 font-sans selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold tracking-tighter bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            AN.DEV
          </span>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#certificates" className="hover:text-cyan-400 transition-colors">Certificates</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#contact" className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full transition-all">Contact</a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-32 pb-20">
        {/* Hero Section */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-32"
        >
          <h2 className="text-cyan-500 font-mono mb-4 text-sm tracking-widest uppercase">Software Engineer</h2>
          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            ABERASH <br /> <span className="text-slate-500">NEGASH</span>
          </h1>
          <p className="max-w-2xl text-lg text-slate-400 leading-relaxed mb-8">
            Specializing in <span className="text-white">Full-Stack Development</span> and <span className="text-white">AI Systems</span>. 
            Currently building scalable solutions and deep learning pipelines in Addis Ababa.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <MapPin size={16} className="text-cyan-500" /> Addis Ababa, Ethiopia
            </div>
            <div className="flex items-center gap-2 text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <Mail size={16} className="text-cyan-500" /> aberashnegash12@gmail.com
            </div>
            <div className="flex items-center gap-2 text-sm bg-slate-900 border border-slate-800 px-4 py-2 rounded-full">
              <Phone size={16} className="text-cyan-500" /> +251 907 369 600
            </div>
          </div>
        </motion.section>

        {/* Skills Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-32">
          <motion.div {...fadeIn} className="md:col-span-2 p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-cyan-500/50 transition-colors">
            <div className="flex items-center gap-4 mb-4">
               <Code2 className="text-cyan-500" size={32} />
               <Database className="text-blue-500" size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2">Core Tech Stack</h3>
            <div className="flex flex-wrap gap-2 mt-4">
              {['React.js', 'Spring Boot', 'Laravel', 'Python', 'Tailwind CSS', 'MySQL'].map(skill => (
                <span key={skill} className="px-3 py-1 bg-slate-800 rounded-md text-xs font-mono">{skill}</span>
              ))}
            </div>
          </motion.div>
          <motion.div {...fadeIn} className="p-8 bg-cyan-600/10 border border-cyan-500/20 rounded-3xl">
            <BrainCircuit className="text-cyan-400 mb-4" size={32} />
            <h3 className="text-xl font-bold mb-2">AI Specialties</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Experience with CNN-LSTM-CTC architectures, YOLOv5, and Amharic text recognition pipelines.
            </p>
          </motion.div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="mb-32 grid md:grid-cols-2 gap-12">
          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
              Experience <div className="h-px bg-slate-800 flex-grow" />
            </h2>
            <div className="space-y-12">
              {[
                {
                  role: "Software Engineering Intern",
                  company: "Ethiopian AI Institute (EAII)",
                  period: "2024",
                  desc: "Developed Amharic text recognition using deep learning and YOLOv5."
                },
                {
                  role: "Software Engineering Intern",
                  company: "INSA",
                  period: "2024",
                  desc: "Built responsive web apps using React.js and Spring Boot REST APIs."
                }
              ].map((job, i) => (
                <div key={i} className="relative pl-8 border-l border-slate-800 group">
                  <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-slate-800 rounded-full group-hover:bg-cyan-500 transition-colors shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                  <span className="text-xs font-mono text-cyan-500 uppercase tracking-widest">{job.period}</span>
                  <h3 className="text-xl font-bold mt-1">{job.role}</h3>
                  <p className="text-slate-400 mt-1 mb-2">{job.company}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{job.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div {...fadeIn}>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
              Education <div className="h-px bg-slate-800 flex-grow" />
            </h2>
            <div className="p-8 bg-slate-900/30 border border-slate-800 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <GraduationCap size={80} />
              </div>
              <GraduationCap className="text-cyan-500 mb-4" size={32} />
              <h3 className="text-xl font-bold">B.Sc. in Software Engineering</h3>
              <p className="text-slate-400 italic mb-4">Wachemo University</p>
              <p className="text-sm text-slate-500 leading-relaxed">
                Graduated with honors and deep hands-on experience in full-stack engineering and AI model implementation.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Certificates Section */}
        <section id="certificates" className="mb-32">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            Certifications <div className="h-px bg-slate-800 flex-grow" />
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {certificates.map((cert, i) => (
              <motion.div 
                key={i} 
                {...fadeIn}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-6 bg-slate-900/40 border border-slate-800 rounded-2xl flex items-start gap-4 hover:border-cyan-500/50 transition-all"
              >
                <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-500">
                  <Award size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">{cert.title}</h3>
                  <p className="text-sm text-slate-400 mt-1">{cert.issuer}</p>
                  <div className="flex items-center gap-2 mt-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest">
                    <CheckCircle2 size={12} className="text-emerald-500" />
                    {cert.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Grid */}
        <section id="projects" className="mb-32">
          <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
            Projects <div className="h-px bg-slate-800 flex-grow" />
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                {...fadeIn}
                whileHover={{ y: -5 }}
                className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl hover:bg-slate-900/60 transition-all group"
              >
                <div className="mb-4 p-3 bg-slate-950 w-fit rounded-2xl border border-slate-800 group-hover:border-cyan-500/50 transition-colors">
                  {project.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.desc}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-800/50 px-2 py-1 rounded">{tag}</span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <button type="button" className="text-xs font-bold text-cyan-500 flex items-center gap-1 hover:text-cyan-400 transition-colors uppercase tracking-wider">
                    Live Demo <ExternalLink size={12} />
                  </button>
                  <button type="button" className="text-xs font-bold text-slate-400 flex items-center gap-1 hover:text-white transition-colors uppercase tracking-wider">
                    Source <Github size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="mb-32">
          <motion.div {...fadeIn} className="bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-[3rem] p-8 md:p-16 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full" />
            <div className="grid md:grid-cols-2 gap-12 relative z-10">
              <div>
                <h2 className="text-4xl font-bold mb-6 tracking-tight">Let's build something <span className="text-cyan-500">extraordinary</span>.</h2>
                <p className="text-slate-400 mb-8 leading-relaxed">
                  I'm currently looking for new freelance opportunities and full-time roles. 
                  Have a project in mind? Let's connect.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-slate-300">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-cyan-500">
                      <Mail size={18} />
                    </div>
                    aberashnegash12@gmail.com
                  </div>
                  <div className="flex items-center gap-4 text-slate-300">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center text-cyan-500">
                      <Phone size={18} />
                    </div>
                    +251 907 369 600
                  </div>
                </div>
              </div>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:border-cyan-500 outline-none transition-colors" />
                <input type="email" placeholder="Email Address" required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:border-cyan-500 outline-none transition-colors" />
                <textarea rows={4} placeholder="Your Message" required className="w-full bg-slate-950 border border-slate-800 rounded-2xl px-6 py-4 focus:border-cyan-500 outline-none transition-colors resize-none" />
                <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="pt-20 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-sm mb-6">Designed by Aberash Negash © 2026</p>
          <div className="flex justify-center gap-6">
            <a href="https://github.com" className="text-slate-400 hover:text-white transition-colors" aria-label="GitHub" title="GitHub"><Github size={20} /></a>
            <a href="mailto:aberashnegash12@gmail.com" className="text-slate-400 hover:text-white transition-colors" aria-label="Mail" title="Mail"><Mail size={20} /></a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;