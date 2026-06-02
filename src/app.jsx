import React from 'react';
import { Github, Linkedin, ExternalLink, Shield, Cpu, Layers, FileText, ArrowUpRight, Mail } from 'lucide-react';

export default function App() {
  const links = {
    github: "https://github.com/KAUSHTUBH10",
    linkedin: "https://linkedin.com/in/kaushtubh-kumar",
    email: "mailto:kaushtubh27@gmail.com", // Updated to professional email channel
    resume: "https://drive.google.com/drive/folders/16onfl2fYXs--DmClGgi0aB-zMKkt8yq2?usp=sharing" // You can replace this with a Google Drive link to your resume later
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-[#0b0f19]/70 border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="text-sm font-mono tracking-widest text-indigo-400 font-semibold">&lt;KK /&gt;</span>
          <div className="flex items-center space-x-8 text-sm font-medium text-slate-400">
            <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-indigo-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
            <a href={links.resume} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-indigo-400 hover:text-indigo-300 transition-colors">
              Resume <FileText className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-5xl mx-auto px-6 pt-24 pb-20 md:pt-36 md:pb-32 flex flex-col justify-center">
        <p className="text-sm font-mono text-indigo-400 mb-3 tracking-wide">Hi, my name is</p>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-slate-100 mb-4">
          Kaushtubh Kumar.
        </h1>
        <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-slate-400 mb-6">
          Building High-Performance Web Apps &amp; Intelligent ML Architectures.
        </h2>
        <p className="max-w-2xl text-base md:text-lg text-slate-400 mb-10 leading-relaxed">
          I am a systems and software engineer focused on the intersection of scalable full-stack platforms and unsupervised machine learning architectures for financial security and anomaly detection.
        </p>
        
        <div className="flex flex-wrap items-center gap-4">
          <a 
            href="#projects" 
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg shadow-lg shadow-indigo-600/20 transition-all text-sm flex items-center gap-2 group"
          >
            View Production Work
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <div className="flex items-center space-x-2 ml-2">
            <a href={links.github} target="_blank" rel="noreferrer" className="p-2.5 text-slate-400 hover:text-slate-100 transition-colors border border-slate-800 rounded-lg hover:bg-slate-800/40" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="p-2.5 text-slate-400 hover:text-slate-100 transition-colors border border-slate-800 rounded-lg hover:bg-slate-800/40" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </header>

      {/* Projects Area */}
      <main className="max-w-5xl mx-auto px-6 space-y-32 pb-32">
        
        <section id="projects" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">Featured Engineering Projects</h3>
            <div className="h-[1px] flex-grow bg-slate-800"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            
            {/* Project 1: Anomaly Detection */}
            <div className="bg-[#111827]/50 border border-slate-800/80 rounded-xl p-6 hover:border-slate-700/80 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-4 text-indigo-400">
                  <Shield className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-100 group-hover:text-indigo-400 transition-colors mb-2">
                  Hybrid ML-Based Anomaly Detection for UPI Transactions
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  An end-to-end anomaly detection framework designed for real-time transaction monitoring. Implements unsupervised machine learning models (Isolation Forests and Autoencoders) to identify irregular payment behaviors, mitigating security risks and suppressing false-positive rates. Research peer-reviewed and accepted at **ICICCS-2026** and provisionally at **ICCIET-2026**.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['Python', 'Isolation Forest', 'Autoencoders', 'Scikit-Learn'].map((tech) => (
                    <span key={tech} className="text-[11px] font-mono bg-slate-800/60 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/40">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                  <a href={`${links.github}/upi-transaction-anomaly-detection`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-slate-200 transition-colors">
                    Source Repository <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Project 2: ShaktiSeva */}
            <div className="bg-[#111827]/50 border border-slate-800/80 rounded-xl p-6 hover:border-slate-700/80 transition-all flex flex-col justify-between group">
              <div>
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="text-lg font-bold text-slate-100 group-hover:text-emerald-400 transition-colors mb-2">
                  ShaktiSeva — Full-Stack Marketplace Platform
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  Architected and engineered a comprehensive, responsive employment marketplace platform. Features clean relational database normalization utilizing SQL optimized for low-latency user queries, decoupled custom API routing networks, and a dynamic dashboard layout built for maximum interface accessibility.
                </p>
              </div>
              <div>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {['React.js', 'Node.js', 'Express', 'SQL', 'Tailwind'].map((tech) => (
                    <span key={tech} className="text-[11px] font-mono bg-slate-800/60 text-slate-300 px-2.5 py-1 rounded-md border border-slate-700/40">{tech}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 text-sm font-medium text-slate-400">
                  <a href={`${links.github}/shaktiseva-platform`} target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-slate-200 transition-colors">
                    Source Repository <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">Industry Experience</h3>
            <div className="h-[1px] flex-grow bg-slate-800"></div>
          </div>

          <div className="space-y-8 max-w-3xl">
            <div className="relative pl-6 border-l-2 border-slate-800 hover:border-indigo-500/60 transition-colors py-1">
              <div className="absolute w-3 h-3 bg-indigo-500 border border-[#0b0f19] rounded-full -left-[7px] top-2.5"></div>
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                <div>
                  <h4 className="text-base font-semibold text-slate-100">Research &amp; Development Intern</h4>
                  <p className="text-sm text-indigo-400 font-medium">Defence Research and Development Organisation (DRDO)</p>
                </div>
                <span className="text-xs font-mono text-slate-500 mt-1 md:mt-0">Delhi, India</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">
                Conducted benchmarking assessments analyzing traditional classical systems against emerging quantum computing implementations. Collaborated inside security-sensitive operational clusters to refine data processing pathways and study algorithm performance.
              </p>
            </div>
          </div>
        </section>

        {/* Technical Capability Grid */}
        <section id="skills" className="scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100">Technical Capability Grid</h3>
            <div className="h-[1px] flex-grow bg-slate-800"></div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-[#111827]/30 border border-slate-800/50 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3 text-indigo-400 font-medium text-sm">
                <Cpu className="w-4 h-4" /> Machine Learning &amp; Analytics
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-400">
                <li>• Python (Scikit-Learn, Pandas)</li>
                <li>• Isolation Forest &amp; Autoencoders</li>
                <li>• Anomaly / Outlier Detection</li>
                <li>• Live Data Stream Analytics</li>
              </ul>
            </div>

            <div className="bg-[#111827]/30 border border-slate-800/50 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3 text-emerald-400 font-medium text-sm">
                <Layers className="w-4 h-4" /> Full-Stack Architectures
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-400">
                <li>• React.js &amp; Context Aggregation</li>
                <li>• Node.js &amp; Express APIs</li>
                <li>• SQL Relational Schema Design</li>
                <li>• Secure System Architecture</li>
              </ul>
            </div>

            <div className="bg-[#111827]/30 border border-slate-800/50 rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3 text-amber-400 font-medium text-sm">
                <FileText className="w-4 h-4" /> Core Computing Foundational
              </div>
              <ul className="space-y-2 text-xs font-mono text-slate-400">
                <li>• Relational Database Normalization</li>
                <li>• Discrete Mathematics Foundations</li>
                <li>• Computation Theory (Turing Machines)</li>
                <li>• Web3 &amp; Distributed Systems</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Action Call Widget */}
        <section className="bg-gradient-to-r from-indigo-950/40 to-slate-900/40 border border-slate-800/60 rounded-2xl p-8 md:p-12 text-center max-w-3xl mx-auto">
          <h3 className="text-xl md:text-2xl font-bold tracking-tight text-slate-100 mb-3">Looking to add systems intelligence to your team?</h3>
          <p className="text-sm text-slate-400 mb-6 max-w-md mx-auto">
            I am currently open to high-impact freelance opportunities, contract engineering roles, and custom backend/ML work.
          </p>
          <a href={links.email} className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg text-sm transition-colors">
            <Mail className="w-4 h-4" /> Connect via Email
          </a>
        </section>

      </main>

      <footer className="border-t border-slate-950 bg-[#070a12] py-8 text-center text-xs font-mono text-slate-600">
        &copy; {new Date().getFullYear()} Kaushtubh Kumar. Built with React &amp; Tailwind.
      </footer>
    </div>
  );
}