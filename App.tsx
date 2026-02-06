
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, 
  X, 
  Moon, 
  Sun, 
  ArrowRight, 
  Instagram, 
  Mail, 
  ChevronRight
} from 'lucide-react';
import { PROJECTS, PRIMARY_SKILLS, EMERGING_SKILLS, HOBBIES } from './constants';
import { Project } from './types';

// --- Sub-components ---

const Navbar: React.FC<{
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  openMenu: () => void;
  sections: { name: string; id: string }[];
  onNavigate: (id: string) => void;
}> = ({ darkMode, setDarkMode, openMenu, sections, onNavigate }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 px-6 py-4 flex justify-between items-center bg-white/80 dark:bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-100 dark:border-white/10 transition-colors duration-300">
      <div 
        onClick={() => onNavigate('home')}
        className="text-2xl font-black font-heading tracking-tighter hover:scale-105 transition-transform cursor-pointer"
      >
        AK.
      </div>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {sections.map((section) => (
          <button 
            key={section.id} 
            onClick={() => onNavigate(section.id)}
            className="text-sm font-bold uppercase tracking-widest hover:text-indigo-500 transition-colors cursor-pointer"
          >
            {section.name}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={() => setDarkMode(!darkMode)}
          className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          aria-label="Toggle Dark Mode"
        >
          {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-indigo-600" />}
        </button>
        <button 
          onClick={openMenu}
          className="p-3 rounded-full bg-black dark:bg-white text-white dark:text-black hover:scale-105 transition-transform md:hidden"
          aria-label="Open Mobile Menu"
        >
          <Menu size={20} />
        </button>
      </div>
    </nav>
  );
};

const MobileMenu: React.FC<{
  isOpen: boolean;
  closeMenu: () => void;
  sections: { name: string; id: string }[];
  onNavigate: (id: string) => void;
}> = ({ isOpen, closeMenu, sections, onNavigate }) => {
  const handleItemClick = (id: string) => {
    onNavigate(id);
    closeMenu();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-50 bg-white dark:bg-[#0a0a0a] flex flex-col items-center justify-center p-8"
        >
          <button 
            onClick={closeMenu}
            className="absolute top-6 right-6 p-3 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Close Mobile Menu"
          >
            <X size={28} />
          </button>
          <div className="flex flex-col items-center gap-10">
            {sections.map((section, idx) => (
              <motion.button
                key={section.id}
                onClick={() => handleItemClick(section.id)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="text-4xl font-heading font-extrabold hover:text-indigo-500 transition-colors cursor-pointer"
              >
                {section.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const ProjectDetail: React.FC<{
  project: Project;
  onClose: () => void;
}> = ({ project, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = 'unset'; };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-white dark:bg-[#0a0a0a] overflow-y-auto"
    >
      <div className="sticky top-0 p-6 flex justify-between items-center z-10 bg-inherit/80 backdrop-blur-md border-b border-gray-100 dark:border-white/10">
        <button onClick={onClose} className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
          <X size={20} className="group-hover:rotate-90 transition-transform" /> 
          Close
        </button>
        <div className="text-xs uppercase tracking-[0.2em] font-bold opacity-50">Project Detail / {project.year}</div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-end">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-8xl font-heading font-black mb-6 leading-none">
              {project.title}
            </h1>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-300 text-xs font-bold rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <p className="text-xl md:text-2xl leading-relaxed text-gray-600 dark:text-gray-400 italic">
              "{project.shortDesc}"
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-gray-100 dark:border-gray-800 pt-6">
              <div>
                <h4 className="text-xs uppercase font-bold opacity-40 mb-1">Role</h4>
                <p>{project.role}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase font-bold opacity-40 mb-1">Year</h4>
                <p>{project.year}</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-24 rounded-3xl overflow-hidden shadow-2xl"
        >
          <img src={project.image} alt={project.title} className="w-full h-auto object-cover" loading="lazy" />
        </motion.div>

        <div className="max-w-3xl mx-auto mb-24">
          <h3 className="text-3xl font-heading font-bold mb-8">The Process</h3>
          <p className="text-lg leading-loose text-gray-700 dark:text-gray-300">
            {project.longDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {project.gallery.map((img, idx) => (
            <div key={idx} className="rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform">
              <img src={img} alt={`${project.title} gallery ${idx}`} className="w-full h-full object-cover aspect-[4/3]" loading="lazy" />
            </div>
          ))}
        </div>

        <div className="mt-24 pt-12 border-t border-gray-100 dark:border-gray-800 text-center">
           <button onClick={onClose} className="px-10 py-4 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold hover:scale-110 active:scale-95 transition-transform">
              Back to Work
           </button>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main App Component ---

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const sections = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Work', id: 'work' },
    { name: 'Hobbies', id: 'hobbies' },
    { name: 'Contact', id: 'contact' }
  ];

  const scrollToSection = useCallback((id: string) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, []);

  const skillColor = (idx: number) => {
    const colors = ['bg-pink-500', 'bg-indigo-500', 'bg-emerald-500', 'bg-amber-500'];
    return colors[idx % colors.length];
  };

  return (
    <div className="min-h-screen bg-[#f9fafb] dark:bg-[#0a0a0a] text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <Navbar 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        openMenu={toggleMenu} 
        sections={sections} 
        onNavigate={scrollToSection}
      />
      <MobileMenu 
        isOpen={menuOpen} 
        closeMenu={() => setMenuOpen(false)} 
        sections={sections} 
        onNavigate={scrollToSection}
      />

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail project={selectedProject} onClose={() => setSelectedProject(null)} />
        )}
      </AnimatePresence>

      <main className="relative">
        {/* HERO */}
        <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center p-6 pt-24 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-[0.4em] mb-4 text-indigo-600 dark:text-indigo-400">
              Aarushi Kohli
            </h2>
            <h1 className="text-6xl md:text-[9rem] font-black font-heading leading-none tracking-tight mb-8">
              Design <br />
              <span className="text-outline-indigo-500 text-transparent" style={{ WebkitTextStroke: darkMode ? '2px white' : '2px black' }}>Stories.</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl md:text-3xl leading-snug font-light mb-12 italic opacity-80">
              “I design stories — sometimes with type, <br className="hidden md:block" /> sometimes with illustrations, always with intent.”
            </p>
            <motion.button
              onClick={() => scrollToSection('work')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-10 py-5 bg-black dark:bg-white text-white dark:text-black rounded-full font-bold text-lg hover:shadow-xl transition-all cursor-pointer"
            >
              See My Work <ArrowRight size={20} />
            </motion.button>
          </motion.div>

          {/* Floating Accents */}
          <div className="absolute top-1/4 left-10 w-24 h-24 bg-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-700"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-gray-100 dark:border-white/5 rounded-full -z-10"></div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-24 md:py-48 px-6 bg-gray-50 dark:bg-[#111111]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[3/4] rounded-3xl overflow-hidden rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
                <img src="https://iili.io/fbIlqDN.md.png" alt="fbIlqDN.md.png" alt="Aarushi Kohli Portrait" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-indigo-500 rounded-2xl -z-10 rotate-12 flex items-center justify-center p-4">
                 <p className="text-white font-heading font-black text-center text-sm leading-tight">
                    COMMUNICATION DESIGNER
                 </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-500 mb-6">Introduction</h2>
              <h3 className="text-4xl md:text-6xl font-heading font-extrabold mb-8 leading-tight">
                Playful approach. <br /> Thoughtful visuals.
              </h3>
              <p className="text-xl leading-relaxed text-gray-600 dark:text-gray-400 mb-8">
                Aarushi is a communication designer focused on illustration, typography, storytelling, and branding. She enjoys exploring bold ideas, expressive visuals, and engaging interactions that make design feel human and fun.
              </p>
              <div className="flex gap-4">
                <div className="w-12 h-1 bg-black dark:bg-white mt-4"></div>
                <p className="text-lg font-medium italic opacity-80">
                  Currently exploring the edge of digital and physical visual identities.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="py-24 md:py-48 px-6 bg-[#f9fafb] dark:bg-[#0a0a0a]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
               <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-500 mb-4">The Toolkit</h2>
               <h3 className="text-5xl md:text-7xl font-heading font-black">Skills & Progress</h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
              <div className="space-y-12">
                <h4 className="text-2xl font-bold flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-black dark:bg-white flex items-center justify-center text-white dark:text-black text-xs">01</span>
                  Primary Focus
                </h4>
                <div className="space-y-10">
                  {PRIMARY_SKILLS.map((skill, idx) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-end mb-3">
                        <span className="text-xl font-heading font-bold">{skill.name}</span>
                        <span className="text-sm font-mono opacity-50">{skill.level}%</span>
                      </div>
                      <div className="h-4 bg-gray-200 dark:bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.1 }}
                          className={`h-full ${skillColor(idx)}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-12">
                <h4 className="text-2xl font-bold flex items-center gap-3">
                   <span className="w-8 h-8 rounded-lg bg-indigo-500 flex items-center justify-center text-white text-xs">02</span>
                   Emerging & Learning
                </h4>
                <div className="flex flex-wrap gap-4">
                   {EMERGING_SKILLS.map((skill, idx) => (
                     <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="px-8 py-6 rounded-3xl border-2 border-dashed border-gray-200 dark:border-white/10 flex flex-col gap-2 hover:border-indigo-500 hover:bg-indigo-50/50 dark:hover:bg-indigo-900/10 transition-all cursor-default group"
                     >
                       <span className="text-xs uppercase font-bold opacity-40 group-hover:text-indigo-500">Learning</span>
                       <span className="text-xl font-heading font-bold">{skill}</span>
                     </motion.div>
                   ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* WORK */}
        <section id="work" className="py-24 md:py-48 px-6 bg-gray-50 dark:bg-[#0c0c0c]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-500 mb-4">Portfolio</h2>
                <h3 className="text-5xl md:text-8xl font-heading font-black leading-none">Featured <br /> Projects.</h3>
              </div>
              <p className="max-w-xs text-gray-500 dark:text-gray-400 font-medium">
                A curated selection of work ranging from branding identities to experimental typography.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
              {PROJECTS.map((project, idx) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx % 2 * 0.2 }}
                  onClick={() => setSelectedProject(project)}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-8 shadow-xl">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black scale-0 group-hover:scale-100 transition-transform duration-500 delay-100">
                        <ArrowRight size={24} />
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-start px-2">
                    <div>
                       <h4 className="text-3xl font-heading font-black mb-2 group-hover:text-indigo-500 transition-colors">
                        {project.title}
                       </h4>
                       <p className="text-gray-500 dark:text-gray-400 font-medium line-clamp-2 max-w-sm">
                        {project.shortDesc}
                       </p>
                    </div>
                    <span className="text-xs font-mono opacity-30 mt-2">{project.year}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* HOBBIES */}
        <section id="hobbies" className="py-24 md:py-48 px-6 bg-[#f9fafb] dark:bg-[#0a0a0a] overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-24">
               <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-500 mb-4">The Human Side</h2>
               <h3 className="text-5xl md:text-7xl font-heading font-black">Interests & Vibes</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {HOBBIES.map((hobby, idx) => (
                <motion.div
                  key={hobby.name}
                  whileHover={{ y: -10, rotate: idx % 2 === 0 ? 2 : -2 }}
                  className={`${hobby.color} p-8 rounded-[2rem] aspect-square flex flex-col items-center justify-center text-center shadow-lg transition-all border border-transparent hover:border-black/10 dark:hover:border-white/10`}
                >
                  <span className="text-5xl mb-6 drop-shadow-md">{hobby.icon}</span>
                  <span className="text-lg font-heading font-extrabold leading-tight text-gray-900 dark:text-gray-100">
                    {hobby.name.split(' ').join('\n')}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-24 p-12 bg-indigo-600 rounded-[3rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
               <div className="flex-1">
                  <h4 className="text-3xl font-heading font-bold mb-4">Always Learning</h4>
                  <p className="text-indigo-100 text-lg">
                    When I'm not designing, I'm usually picking up a new language, exploring micro-content creation, or just staring at textures in the wild. Design is a life-long observation!
                  </p>
               </div>
               <div className="px-10 py-5 bg-white text-indigo-600 rounded-full font-black uppercase tracking-widest text-sm animate-bounce-slow">
                  Curiosity Driven
               </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-24 md:py-48 px-6 bg-black text-white relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 relative z-10">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-indigo-400 mb-6">Get in Touch</h2>
              <h3 className="text-6xl md:text-8xl font-heading font-black mb-12 leading-none">Let's <br /> Create <br /> Magic.</h3>
              
              <div className="space-y-8">
                <a href="mailto:aarushi.kohli10@gmail.com" className="group flex items-center gap-6 text-2xl md:text-3xl font-heading hover:text-indigo-400 transition-colors">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-indigo-400 group-hover:scale-110 transition-all">
                    <Mail size={24} />
                  </div>
                  aarushi.kohli10@gmail.com
                </a>
                <a href="https://instagram.com/aarushhhii" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-6 text-2xl md:text-3xl font-heading hover:text-indigo-400 transition-colors">
                  <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:border-indigo-400 group-hover:scale-110 transition-all">
                    <Instagram size={24} />
                  </div>
                  @aarushhhii
                </a>
              </div>
            </div>

            <div className="bg-white/5 p-8 md:p-12 rounded-[2rem] border border-white/10 backdrop-blur-xl">
              <form 
                action="mailto:aarushi.kohli10@gmail.com" 
                method="post" 
                encType="text/plain" 
                className="space-y-6"
              >
                <div className="space-y-2">
                  <label htmlFor="name" className="text-xs uppercase font-bold tracking-widest opacity-50 text-white">Your Name</label>
                  <input 
                    id="name"
                    type="text" 
                    name="name" 
                    placeholder="Jane Doe" 
                    className="w-full bg-white/10 border-b border-white/20 py-4 px-2 outline-none focus:border-indigo-500 transition-colors placeholder:text-white/20 text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-xs uppercase font-bold tracking-widest opacity-50 text-white">Email Address</label>
                  <input 
                    id="email"
                    type="email" 
                    name="email" 
                    placeholder="jane@example.com" 
                    className="w-full bg-white/10 border-b border-white/20 py-4 px-2 outline-none focus:border-indigo-500 transition-colors placeholder:text-white/20 text-white"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase font-bold tracking-widest opacity-50 text-white">Your Vision</label>
                  <textarea 
                    id="message"
                    name="message" 
                    rows={4} 
                    placeholder="Tell me about your project..." 
                    className="w-full bg-white/10 border-b border-white/20 py-4 px-2 outline-none focus:border-indigo-500 transition-colors resize-none placeholder:text-white/20 text-white"
                    required
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full py-6 bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-600 active:scale-95 transition-all shadow-xl shadow-indigo-500/20"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-900/20 rounded-full blur-[120px] pointer-events-none"></div>
        </section>

        {/* FOOTER */}
        <footer className="py-12 px-6 bg-black text-white border-t border-white/10">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
             <div className="text-3xl font-heading font-black">AK.</div>
             <div className="flex gap-8 text-sm uppercase font-bold tracking-widest opacity-50">
               <button onClick={() => scrollToSection('home')} className="hover:opacity-100 transition-opacity uppercase font-bold cursor-pointer">Top</button>
               <button onClick={() => scrollToSection('about')} className="hover:opacity-100 transition-opacity uppercase font-bold cursor-pointer">About</button>
               <button onClick={() => scrollToSection('work')} className="hover:opacity-100 transition-opacity uppercase font-bold cursor-pointer">Work</button>
               <button onClick={() => scrollToSection('contact')} className="hover:opacity-100 transition-opacity uppercase font-bold cursor-pointer">Contact</button>
             </div>
             <p className="text-xs opacity-30 text-center md:text-right font-medium">
               &copy; {new Date().getFullYear()} Aarushi Kohli. <br /> Performance optimized.
             </p>
          </div>
        </footer>
      </main>

      {/* Floating Back to Top Button */}
      <motion.button
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        onClick={() => scrollToSection('home')}
        className="fixed bottom-8 right-8 w-14 h-14 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-white/10 rounded-full flex items-center justify-center shadow-xl z-30 hover:scale-110 active:scale-90 transition-transform cursor-pointer"
        aria-label="Scroll to top"
      >
        <ChevronRight className="-rotate-90 text-gray-900 dark:text-gray-100" />
      </motion.button>
    </div>
  );
}
