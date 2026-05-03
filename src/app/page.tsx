"use client";
import { motion } from "framer-motion";
import { Brain, Zap, BarChart3, BookOpen, Upload, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#dashboard", label: "Dashboard" },
];

const stats = [
  { value: "94%", label: "Prediction Accuracy", color: "#6366f1" },
  { value: "3x", label: "Faster Preparation", color: "#06b6d4" },
  { value: "50K+", label: "Papers Analyzed", color: "#10b981" },
  { value: "12min", label: "Avg. Analysis Time", color: "#f59e0b" },
];

const features = [
  {
    icon: Upload,
    title: "Multi-Paper Upload",
    desc: "Drag & drop PDFs or images from multiple years. Batch processing with instant extraction.",
    tag: "Core",
    color: "#6366f1",
    gradient: "from-indigo-500/20 to-violet-500/10",
  },
  {
    icon: Brain,
    title: "AI Pattern Analysis",
    desc: "Gemini AI identifies topic frequency, question patterns, difficulty distribution & year-wise trends.",
    tag: "AI-Powered",
    color: "#8b5cf6",
    gradient: "from-violet-500/20 to-purple-500/10",
  },
  {
    icon: BookOpen,
    title: "Syllabus Mapping",
    desc: "Cross-reference extracted topics with official syllabus. Reveal coverage gaps instantly.",
    tag: "Smart",
    color: "#06b6d4",
    gradient: "from-cyan-500/20 to-sky-500/10",
  },
  {
    icon: Zap,
    title: "Study Planner",
    desc: "AI auto-generates a prioritized day-wise study schedule based on your analysis results.",
    tag: "Automated",
    color: "#f59e0b",
    gradient: "from-amber-500/20 to-orange-500/10",
  },
  {
    icon: BarChart3,
    title: "Visual Analytics",
    desc: "Interactive heatmaps, trend charts, and coverage sunbursts for deep pattern insights.",
    tag: "Insights",
    color: "#10b981",
    gradient: "from-emerald-500/20 to-teal-500/10",
  },
  {
    icon: Sparkles,
    title: "Practice Questions",
    desc: "AI-generated similar questions for high-priority topics. Practice smarter, not harder.",
    tag: "Practice",
    color: "#f43f5e",
    gradient: "from-rose-500/20 to-pink-500/10",
  },
];

const steps = [
  { num: "01", title: "Upload Papers", desc: "Drop multiple years of past question papers in PDF/image format" },
  { num: "02", title: "AI Extracts & Analyzes", desc: "Gemini AI processes every question, maps topics, scores difficulty" },
  { num: "03", title: "Get Deep Insights", desc: "View topic frequency heatmaps, trend charts, syllabus gaps" },
  { num: "04", title: "Study Smart", desc: "Follow your AI-generated study schedule. Practice suggested questions." },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-mesh min-h-screen w-full">
      {/* NAV */}
      <nav className="glass-strong sticky top-0 z-50 border-b border-white/5">
        <div className="container flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">DecodeX</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link href="/analyze">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary text-sm py-2 px-5"
              >
                Try Free →
              </motion.button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="section relative overflow-hidden">
        {/* Orbit decoration */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <div className="w-[600px] h-[600px] rounded-full border border-white/5 opacity-30" />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-indigo-500/10" />
          <div className="absolute w-[800px] h-[800px] rounded-full border border-white/3 opacity-20" />
        </div>

        <div className="container relative text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="inline-flex items-center gap-2 tag tag-primary mb-6">
              <Sparkles size={12} />
              Powered by Google Gemini AI
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Study Smarter with{" "}
              <span className="gradient-text">AI Exam</span>
              <br />
              Intelligence
            </h1>

            <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Upload past question papers. Our AI decodes topic frequencies, predicts important topics,
              maps syllabus gaps, and builds your perfect study plan — in minutes.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/analyze">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-primary text-base py-3 px-8 flex items-center gap-2"
                >
                  <Upload size={18} />
                  Analyze Your Papers
                </motion.button>
              </Link>
              <Link href="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="btn-secondary text-base py-3 px-8 flex items-center gap-2"
                >
                  <BarChart3 size={18} />
                  View Demo Dashboard
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-3xl mx-auto"
          >
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="card text-center py-5"
              >
                <div className="text-3xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-xs text-slate-500 mt-1">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="tag tag-cyan inline-flex mb-4">
              <Zap size={12} /> Everything you need
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              6 Powerful Modules
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto">
              From raw PDFs to a laser-focused study plan — every tool you need in one intelligent platform.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="card gradient-border group cursor-pointer"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}
                  style={{ border: `1px solid ${f.color}30` }}
                >
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg">{f.title}</h3>
                  <span className="tag tag-primary text-xs">{f.tag}</span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-slate-400">4 simple steps from chaos to clarity</p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-1/8 right-1/8 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="card text-center relative"
              >
                <div className="text-5xl font-black gradient-text opacity-30 mb-3">{s.num}</div>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-slate-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl p-1"
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6, #06b6d4)" }}
          >
            <div className="bg-[#0d1117] rounded-xl p-12 md:p-16 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-violet-500/5 to-cyan-500/5" />
              <div className="relative">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4">
                  Ready to Ace Your Exams?
                </h2>
                <p className="text-slate-400 max-w-lg mx-auto mb-8 text-lg">
                  Stop guessing. Start analyzing. Upload your first set of past papers
                  and let AI build your winning study strategy.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link href="/analyze">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary text-base py-3 px-10"
                    >
                      Start Analyzing Free →
                    </motion.button>
                  </Link>
                  <Link href="/dashboard">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-secondary text-base py-3 px-10"
                    >
                      See Sample Dashboard
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-8">
        <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Brain size={12} className="text-white" />
            </div>
            <span className="font-bold gradient-text">DecodeX</span>
          </div>
          <p className="text-sm text-slate-500">
            Built with ❤️ for students. Powered by Google Gemini AI.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
