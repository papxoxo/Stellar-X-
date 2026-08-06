import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../../shared/store/gameStore';
import StarFieldCanvas from '../components/StarFieldCanvas';
import AIRAAssistant from '../components/AIRAAssistant';
import { FaLaptopCode, FaMicrochip, FaRobot, FaGraduationCap, FaSchool, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaGlobe, FaRocket, FaBrain, FaDraftingCompass, FaCubes, FaClipboardCheck, FaChartLine, FaChalkboardTeacher, FaRegLightbulb } from 'react-icons/fa';

// Dev Configuration Flag: Set DEV_MODE = true for developer reset utilities
const DEV_MODE = true;

const LandingPage: React.FC = () => {
  const { setPhase, setAIRAMessage, resetAllStudentProgress } = useGameStore();
  const [showResetModal, setShowResetModal] = React.useState(false);

  useEffect(() => {
    setTimeout(() => {
      setAIRAMessage(
        "Welcome to STELLAR-X CLUB! Become a Space Cadet and master Coding, AI, Robotics & Electronics through immersive missions! Click Begin Mission to start! 🚀",
        'greeting'
      );
    }, 1200);
  }, [setAIRAMessage]);

  const handleBeginMission = () => {
    setPhase('mission-library');
  };

  const handleConfirmReset = () => {
    resetAllStudentProgress();
    setShowResetModal(false);
    setPhase('mission-library');
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white font-inter">
      <StarFieldCanvas theme="default" />

      {/* Stellar-X Nav */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 glass backdrop-blur-md border-b border-cyan-500/20"
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 25 }}
      >
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img
            src="/images/stellarx-logo.png"
            alt="Stellar-X Logo"
            className="w-10 h-10 rounded-full object-cover shadow-lg shadow-cyan-500/30 border border-cyan-400/40"
          />
          <span className="font-orbitron font-bold text-xl gradient-text tracking-wider">STELLAR-X</span>
        </div>

        <div className="hidden lg:flex items-center gap-8 text-sm text-slate-300 font-inter font-medium">
          <button onClick={() => scrollToSection('programs')} className="hover:text-cyan-400 transition-colors">Programs</button>
          <button onClick={() => scrollToSection('journey')} className="hover:text-cyan-400 transition-colors">Mission Journey</button>
          <button onClick={() => scrollToSection('schools')} className="hover:text-cyan-400 transition-colors">Schools</button>
          <button onClick={() => scrollToSection('gallery')} className="hover:text-cyan-400 transition-colors">Gallery</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-cyan-400 transition-colors">About</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-cyan-400 transition-colors">Contact</button>
        </div>

        {DEV_MODE ? (
          <button
            onClick={() => setShowResetModal(true)}
            className="text-xs py-2 px-5 font-orbitron font-bold flex items-center gap-2 rounded-xl border border-pink-500/60 bg-gradient-to-r from-pink-950/80 via-slate-900 to-cyan-950/80 text-cyan-300 shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:scale-105 hover:border-pink-400 transition-all cursor-pointer"
          >
            <span className="text-sm">🔄</span> RESET PROGRESS
          </button>
        ) : (
          <button
            onClick={handleBeginMission}
            className="btn-primary text-sm py-2.5 px-6 font-orbitron font-bold flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:scale-105 transition-transform"
          >
            🚀 Begin Mission
          </button>
        )}
      </motion.nav>

      {/* ============================================================ */}
      {/* 1. HERO SECTION                                              */}
      {/* ============================================================ */}
      <section className="relative z-10 pt-36 pb-20 px-6 max-w-6xl mx-auto text-center">
        {/* Floating orbit ring graphic */}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ width: 550, height: 550 }}
        >
          <svg width="550" height="550" viewBox="0 0 500 500" fill="none" className="opacity-20">
            <ellipse cx="250" cy="250" rx="240" ry="80" stroke="url(#orbitGrad)" strokeWidth="1" strokeDasharray="8 6"/>
            <ellipse cx="250" cy="250" rx="200" ry="60" stroke="url(#orbitGrad2)" strokeWidth="1" strokeDasharray="4 8"/>
            <defs>
              <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d4ff"/>
                <stop offset="100%" stopColor="#8b5cf6"/>
              </linearGradient>
              <linearGradient id="orbitGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f472b6"/>
                <stop offset="100%" stopColor="#00d4ff"/>
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Hero Title & Text */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(to right, transparent, #00d4ff)' }} />
            <span className="font-orbitron text-xs md:text-sm text-cyan-400 font-bold tracking-widest uppercase px-3 py-1 glass rounded-full border border-cyan-500/30">
              AI-Powered Space STEM Learning
            </span>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: 'linear-gradient(to left, transparent, #00d4ff)' }} />
          </div>

          <h1 className="font-playful font-extrabold text-6xl md:text-9xl mb-3 tracking-wide">
            <span className="gradient-text">STELLAR-X</span>
            <span className="text-white"> CLUB</span>
          </h1>

          <div className="text-2xl md:text-3xl font-orbitron font-bold text-cyan-300 mb-2 tracking-wide">
            SPACE & CODING CLUB
          </div>

          <div className="text-lg md:text-xl font-orbitron font-semibold text-purple-300 mb-6 tracking-wider">
            Learn. Build. Explore.
          </div>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Become a Space Cadet and master Coding, Artificial Intelligence, Robotics, Electronics, and Space Technology through immersive project-based missions designed for Grades 3–9.
          </p>
        </motion.div>

        {/* Hero CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={handleBeginMission}
            className="btn-primary flex items-center gap-3 text-base px-8 py-4 font-orbitron font-bold shadow-xl shadow-cyan-500/30 hover:scale-105 transition-transform"
          >
            🚀 Begin Mission
          </button>
          <button
            onClick={() => scrollToSection('programs')}
            className="glass flex items-center gap-3 px-8 py-4 rounded-xl text-slate-200 font-orbitron font-bold text-base border border-purple-500/30 hover:border-cyan-400 hover:text-white transition-all"
          >
            Explore Programs
          </button>
        </motion.div>

        {/* Animated Hero Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto glass p-6 rounded-2xl border border-cyan-500/20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {[
            { num: '2500+', label: 'Young Explorers' },
            { num: '25+', label: 'Hands-on Sessions' },
            { num: '35+', label: 'Learning Hours' },
            { num: '1', label: 'Grand Showcase' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center p-3">
              <div className="font-orbitron font-bold text-3xl gradient-text">{num}</div>
              <div className="text-slate-400 text-xs mt-1 font-orbitron uppercase tracking-wider">{label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ============================================================ */}
      {/* 2. PROGRAMS SECTION                                          */}
      {/* ============================================================ */}
      <section id="programs" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Explore. Build. Launch.</h2>
          <p className="text-slate-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Every Stellar-X mission is project-based and designed to transform curious students into confident creators using Coding, Artificial Intelligence, Robotics, Electronics, and real-world engineering challenges.
          </p>
        </div>

        {/* Group A */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-orbitron text-xl font-bold text-cyan-400">Group A:</span>
            <span className="text-slate-300 font-orbitron text-base">Visual Thinkers & Creators (Grades 3–4)</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="glass p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 transition-all flex flex-col justify-between">
              <div>
                <FaLaptopCode className="text-3xl text-cyan-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Mission Control with Scratch</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Design interactive games, animations and stories while learning computational thinking through visual programming.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 transition-all flex flex-col justify-between">
              <div>
                <FaMicrochip className="text-3xl text-purple-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Space Electronics with Micro:bit</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Build smart gadgets, health trackers and sensor-powered projects while understanding the electronics used in real space missions.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-cyan-500/20 hover:border-cyan-400 transition-all flex flex-col justify-between">
              <div>
                <FaRocket className="text-3xl text-pink-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Mars Colony Builders</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Create future habitats, digital systems and engineering solutions inspired by Mars exploration.
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-4 rounded-xl border border-cyan-500/30 flex items-center justify-between flex-wrap gap-4 text-xs font-orbitron">
            <span className="text-cyan-400 font-bold uppercase tracking-wider">Takeaway:</span>
            <span className="text-slate-300">✓ BBC Micro:bit Kit</span>
            <span className="text-slate-300">✓ Space Explorer Prompt Cheatsheet</span>
            <span className="text-slate-300">✓ Certificate of Completion</span>
          </div>
        </div>

        {/* Group B */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-orbitron text-xl font-bold text-purple-400">Group B:</span>
            <span className="text-slate-300 font-orbitron text-base">Programmers & Tinkerers (Grades 5–6)</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="glass p-6 rounded-2xl border border-purple-500/20 hover:border-purple-400 transition-all flex flex-col justify-between">
              <div>
                <FaRobot className="text-3xl text-cyan-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Simulated Space Missions</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Build Mars rover simulations, proposal writing projects and interactive mission experiences.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-purple-500/20 hover:border-purple-400 transition-all flex flex-col justify-between">
              <div>
                <FaMicrochip className="text-3xl text-purple-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Electronics, Sensors & AI</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Develop Arduino projects, collect sensor data and understand how intelligent systems interact with hardware.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-purple-500/20 hover:border-purple-400 transition-all flex flex-col justify-between">
              <div>
                <FaGraduationCap className="text-3xl text-pink-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Smart Mission Systems</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Create dashboards, AI-powered applications and collaborative mission technologies.
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-4 rounded-xl border border-purple-500/30 flex items-center justify-between flex-wrap gap-4 text-xs font-orbitron">
            <span className="text-purple-400 font-bold uppercase tracking-wider">Takeaway:</span>
            <span className="text-slate-300">✓ Arduino Electronics Kit</span>
            <span className="text-slate-300">✓ AI Prompt Cheatsheet</span>
            <span className="text-slate-300">✓ Certificate of Completion</span>
          </div>
        </div>

        {/* Group C */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <span className="font-orbitron text-xl font-bold text-pink-400">Group C:</span>
            <span className="text-slate-300 font-orbitron text-base">Space AI & Autonomous Systems (Grades 7–9)</span>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="glass p-6 rounded-2xl border border-pink-500/20 hover:border-pink-400 transition-all flex flex-col justify-between">
              <div>
                <FaRocket className="text-3xl text-cyan-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Design, Code & Innovate</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Design, code & innovate solutions for future space exploration and autonomous engineering.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-pink-500/20 hover:border-pink-400 transition-all flex flex-col justify-between">
              <div>
                <FaMicrochip className="text-3xl text-purple-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Python, AI & Data Automation</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Master Python, Artificial Intelligence algorithms, Arduino sensor networks, data science & automation.
                </p>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-pink-500/20 hover:border-pink-400 transition-all flex flex-col justify-between">
              <div>
                <FaRobot className="text-3xl text-pink-400 mb-4" />
                <h3 className="font-orbitron font-bold text-lg text-white mb-2">Space Mission Dashboards</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Build live space mission dashboards, autonomous Mars rovers, and intelligent satellite communication systems.
                </p>
              </div>
            </div>
          </div>

          <div className="glass p-4 rounded-xl border border-pink-500/30 flex items-center justify-between flex-wrap gap-4 text-xs font-orbitron">
            <span className="text-pink-400 font-bold uppercase tracking-wider">Takeaway:</span>
            <span className="text-slate-300">✓ Advanced Electronics & AI Kit</span>
            <span className="text-slate-300">✓ Space AI Prompt Cheatsheet</span>
            <span className="text-slate-300">✓ Certificate of Completion</span>
          </div>
        </div>

        {/* Animated Floating Skill Chips */}
        <div>
          <h3 className="font-orbitron text-xs text-slate-400 uppercase tracking-widest text-center mb-6">Skills Learned</h3>
          <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
            {[
              'Scratch Programming', 'Python Programming', 'Artificial Intelligence',
              'Prompt Engineering', 'Arduino', 'Micro:bit', 'Raspberry Pi', 'Robotics',
              'Electronics', 'App Development', 'Design Thinking'
            ].map((skill, i) => (
              <motion.span
                key={skill}
                className="glass px-4 py-2 rounded-xl text-xs font-orbitron font-bold text-cyan-300 border border-cyan-500/30 shadow-md"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 2 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.15 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3. MISSION JOURNEY SECTION                                    */}
      {/* ============================================================ */}
      <section id="journey" className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Mission Journey</h2>
          <p className="text-slate-400 text-sm md:text-base">Step-by-step progress from foundational coding to real space mission projects.</p>
        </div>

        {/* Animated Planet Timeline */}
        <div className="glass p-8 rounded-3xl border border-cyan-500/20 mb-12">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { planet: '🌍', name: 'Earth', sub: 'Introduction to Coding' },
              { planet: '🌑', name: 'Moon', sub: 'Programming Foundations' },
              { planet: '🔴', name: 'Mars', sub: 'Python & AI' },
              { planet: '🟡', name: 'Jupiter', sub: 'Electronics & Robotics' },
              { planet: '🌌', name: 'Deep Space', sub: 'Real Mission Projects' },
            ].map(({ planet, name, sub }, i) => (
              <motion.div
                key={name}
                className="flex flex-col items-center gap-2 p-2"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5 + i * 0.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.2 }}
              >
                <div className="text-4xl md:text-5xl filter drop-shadow-md">{planet}</div>
                <div className="font-orbitron font-bold text-sm text-cyan-300">{name}</div>
                <div className="text-slate-400 text-xs font-inter">{sub}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Premium Responsive Process Timeline: Innovation Cycle */}
        <div className="glass p-8 md:p-10 rounded-3xl border border-purple-500/30 text-center shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-10">
            <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(to right, transparent, #8b5cf6)' }} />
            <h3 className="font-orbitron text-sm md:text-lg text-purple-300 font-bold tracking-widest uppercase">
              THE STELLAR <span className="gradient-text">X</span> INNOVATION CYCLE
            </h3>
            <div className="h-px flex-1 max-w-[60px]" style={{ background: 'linear-gradient(to left, transparent, #8b5cf6)' }} />
          </div>

          {/* Timeline Process Flow (Single Line - Zero Scroll) */}
          <div className="flex items-center justify-between gap-1 sm:gap-1.5 md:gap-2 flex-nowrap w-full">
            {[
              { label: 'IDEATE', icon: FaBrain },
              { label: 'DESIGN', icon: FaDraftingCompass },
              { label: 'BUILD', icon: FaCubes },
              { label: 'TEST', icon: FaClipboardCheck },
              { label: 'IMPROVE', icon: FaChartLine },
              { label: 'PRESENT', icon: FaChalkboardTeacher },
              { label: 'REFLECT', icon: FaRegLightbulb },
            ].map(({ label, icon: Icon }, idx) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 md:p-4 glass rounded-xl sm:rounded-2xl border border-purple-500/30 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-500/20 hover:-translate-y-0.5 transition-all duration-300 flex-1 min-w-0 group">
                  {/* Centered Glowing Icon Badge */}
                  <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-950/80 to-cyan-950/80 border border-cyan-500/40 text-cyan-400 text-sm sm:text-base md:text-xl shadow-md group-hover:scale-110 group-hover:text-cyan-300 transition-transform mb-1.5 sm:mb-2 flex-shrink-0">
                    <Icon />
                  </div>
                  {/* Clean Futuristic SemiBold Uppercase Label (0.03em letter spacing) */}
                  <span className="font-orbitron font-semibold text-[8px] sm:text-[10px] md:text-xs text-slate-200 uppercase tracking-[0.03em] whitespace-nowrap text-center">
                    {label}
                  </span>
                </div>
                {idx < 6 && (
                  <div className="text-cyan-400 text-xs sm:text-sm md:text-base font-bold flex-shrink-0 opacity-75 px-0.5">
                    →
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. SCHOOLS SECTION                                           */}
      {/* ============================================================ */}
      <section id="schools" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Bringing AI & Space Education Into Schools</h2>
          <p className="text-slate-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            KiddyPi partners with schools to deliver immersive STEM education through structured programs that integrate seamlessly into the academic year, bringing Coding, AI, Robotics, Electronics, and hands-on innovation into classrooms.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[
            'AI-Powered STEM Curriculum',
            'Coding & Robotics Labs',
            'Electronics Workshops',
            'Prompt Engineering',
            'Project-Based Learning',
            'Innovation Challenges',
            'Holiday Camps',
            'Hackathons',
            'Competition Preparation',
          ].map((item) => (
            <div key={item} className="glass p-6 rounded-2xl border border-cyan-500/20 flex items-center gap-4 hover:border-cyan-400 transition-all">
              <FaSchool className="text-2xl text-cyan-400 flex-shrink-0" />
              <span className="font-orbitron font-semibold text-sm text-slate-200">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. IMPACT SECTION                                            */}
      {/* ============================================================ */}
      <section id="impact" className="relative z-10 py-20 px-6 max-w-5xl mx-auto">
        <div className="glass p-10 rounded-3xl border border-cyan-500/30">
          <h2 className="font-orbitron font-bold text-2xl md:text-4xl text-center gradient-text mb-12">Proven Impact</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
            {[
              { num: '2500+', label: 'Students Trained' },
              { num: '10+', label: 'Years of STEM Experience' },
              { num: '50+', label: 'Students per Cohort' },
              { num: '25+', label: 'Hands-on Sessions' },
              { num: '35+', label: 'Hours of Learning' },
              { num: '1', label: 'Grand Showcase' },
            ].map(({ num, label }) => (
              <div key={label} className="p-2">
                <div className="font-orbitron font-black text-4xl md:text-5xl gradient-text mb-2">{num}</div>
                <div className="text-slate-400 text-xs font-orbitron uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. GALLERY SECTION                                           */}
      {/* ============================================================ */}
      <section id="gallery" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Every Mission Creates Memories</h2>
          <p className="text-slate-300 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            Explore moments from coding labs, robotics workshops, AI projects, electronics experiments, team challenges and our grand student showcases.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            'Mission Launch', 'Coding Sessions', 'AI Projects', 'Robotics Lab',
            'Electronics Workshop', 'Mars Missions', 'Team Challenges', 'Parent Showcase', 'Certificates'
          ].map((cat) => (
            <span key={cat} className="glass px-5 py-3 rounded-2xl text-xs font-orbitron font-bold text-slate-300 border border-purple-500/20 hover:border-cyan-400 hover:text-white transition-all cursor-pointer">
              📸 {cat}
            </span>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. ABOUT SECTION                                             */}
      {/* ============================================================ */}
      <section id="about" className="relative z-10 py-20 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Why Stellar-X?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass p-8 rounded-3xl border border-cyan-500/20 flex flex-col justify-between">
            <div>
              <h3 className="font-orbitron font-bold text-xl text-cyan-400 mb-3">Learn by Building</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Students don't just watch. They design, code, build and experiment.
              </p>
            </div>
            <div className="text-cyan-400 text-xs font-orbitron uppercase tracking-wider font-bold">100% Hands-On</div>
          </div>

          <div className="glass p-8 rounded-3xl border border-purple-500/20 flex flex-col justify-between">
            <div>
              <h3 className="font-orbitron font-bold text-xl text-purple-400 mb-3">Future-Ready Skills</h3>
              <ul className="text-slate-300 text-sm space-y-1 font-inter">
                <li>• Programming & Artificial Intelligence</li>
                <li>• Electronics & Robotics</li>
                <li>• Problem Solving & Design Thinking</li>
                <li>• Collaboration & Leadership</li>
              </ul>
            </div>
            <div className="text-purple-400 text-xs font-orbitron uppercase tracking-wider font-bold mt-4">Industry Aligned</div>
          </div>

          <div className="glass p-8 rounded-3xl border border-pink-500/20 flex flex-col justify-between">
            <div>
              <h3 className="font-orbitron font-bold text-xl text-pink-400 mb-3">Mission Outcomes</h3>
              <ul className="text-slate-300 text-sm space-y-1 font-inter">
                <li>• Computational Thinking</li>
                <li>• Engineering Mindset</li>
                <li>• Innovation & Confidence</li>
                <li>• Real-world Problem Solving</li>
              </ul>
            </div>
            <div className="text-pink-400 text-xs font-orbitron uppercase tracking-wider font-bold mt-4">Measurable Growth</div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 8. CONTACT SECTION                                           */}
      {/* ============================================================ */}
      <section id="contact" className="relative z-10 py-20 px-6 max-w-4xl mx-auto">
        <div className="glass p-10 rounded-3xl border border-cyan-500/30 text-center">
          <h2 className="font-orbitron font-bold text-3xl md:text-4xl gradient-text mb-8">Get in Touch</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="flex items-start gap-3">
              <FaMapMarkerAlt className="text-cyan-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <div className="font-orbitron text-xs text-slate-400 uppercase font-bold">Visit</div>
                <div className="text-sm font-semibold text-slate-200 mt-1">Jayanagar 4th T Block, Bengaluru</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaPhoneAlt className="text-cyan-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <div className="font-orbitron text-xs text-slate-400 uppercase font-bold">Phone</div>
                <div className="text-sm font-semibold text-slate-200 mt-1">+91 95131 26915</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaEnvelope className="text-cyan-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <div className="font-orbitron text-xs text-slate-400 uppercase font-bold">Email</div>
                <a href="mailto:kiddypi@subhanu.com" className="text-sm font-semibold text-cyan-400 hover:underline mt-1 block">kiddypi@subhanu.com</a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FaGlobe className="text-cyan-400 text-xl mt-1 flex-shrink-0" />
              <div>
                <div className="font-orbitron text-xs text-slate-400 uppercase font-bold">Website</div>
                <a href="https://kiddypi.com" target="_blank" rel="noreferrer" className="text-sm font-semibold text-cyan-400 hover:underline mt-1 block">kiddypi.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 9. FINAL CTA SECTION                                         */}
      {/* ============================================================ */}
      <section className="relative z-10 py-20 px-6 max-w-4xl mx-auto text-center">
        <div className="glass p-12 rounded-3xl border border-cyan-500/40 relative overflow-hidden">
          <h2 className="font-orbitron font-bold text-3xl md:text-5xl gradient-text mb-4">Ready for Lift-Off?</h2>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
            Give your child the opportunity to explore Coding, Artificial Intelligence, Robotics and Space Technology through immersive project-based learning.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleBeginMission}
              className="btn-primary flex items-center gap-3 text-base px-8 py-4 font-orbitron font-bold shadow-xl shadow-cyan-500/30 hover:scale-105 transition-transform"
            >
              🚀 Begin Mission
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="glass flex items-center gap-3 px-8 py-4 rounded-xl text-slate-200 font-orbitron font-bold text-base border border-purple-500/30 hover:border-cyan-400 hover:text-white transition-all"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      <AIRAAssistant />

      {/* Futuristic Reset Progress Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <motion.div
            className="relative max-w-md w-full glass-strong rounded-3xl p-8 border border-pink-500/50 shadow-[0_0_50px_rgba(236,72,153,0.25)] text-center"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 250, damping: 22 }}
          >
            {/* Header Badge */}
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl glass flex items-center justify-center text-3xl border border-pink-500/40 text-pink-400">
              🔄
            </div>

            <h3 className="font-orbitron font-bold text-2xl text-white mb-1">
              MISSION RESET
            </h3>
            <p className="text-pink-400 font-orbitron text-xs tracking-widest uppercase mb-6">
              Development Utility
            </p>

            <div className="glass rounded-2xl p-5 text-left mb-6 border border-slate-700/60">
              <p className="text-slate-300 text-sm font-inter mb-3 leading-relaxed">
                This will completely erase all saved mission progress across all learning tracks:
              </p>
              <ul className="text-xs text-slate-400 font-orbitron space-y-1.5 list-disc list-inside">
                <li><span className="text-cyan-400">Group A</span> (Grades 3–4)</li>
                <li><span className="text-purple-400">Group B</span> (Grades 5–6)</li>
                <li><span className="text-amber-400">Group C</span> (Grades 7–9)</li>
              </ul>
              <p className="text-xs text-slate-500 font-inter mt-3 italic">
                This action cannot be undone. All groups will return to brand-new student states.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowResetModal(false)}
                className="flex-1 glass py-3 rounded-xl font-orbitron text-xs font-bold text-slate-300 hover:text-white hover:border-slate-600 transition-all cursor-pointer"
              >
                Cancel
              </button>

              <button
                onClick={handleConfirmReset}
                className="flex-1 py-3 rounded-xl font-orbitron text-xs font-bold bg-gradient-to-r from-pink-600 to-red-600 text-white shadow-lg shadow-pink-600/30 hover:scale-105 transition-all cursor-pointer"
              >
                Reset Everything
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
