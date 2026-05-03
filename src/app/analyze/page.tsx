"use client";
import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Upload, FileText, X, CheckCircle, AlertCircle, Loader2,
  Brain, Sparkles, BookOpen, ArrowRight, ChevronDown
} from "lucide-react";
import toast from "react-hot-toast";
import Link from "next/link";

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  year: string;
  subject: string;
  status: "pending" | "processing" | "done" | "error";
  pages?: number;
  questionsFound?: number;
  fileObj?: File;
}

const subjects = [
  "NIMCET (MCA)",
  "JEE Main (B.Tech)",
  "NEET (Medical)",
  "CUET (UG/PG)",
  "GATE (CS/IT)",
  "UPSC (Civil Services)",
  "SSC CGL",
  "Banking Exams",
  "Computer Science",
  "Mathematics",
  "Other / Custom"
];

const years = ["2024", "2023", "2022", "2021", "2020", "2019", "2018", "2017", "2016", "2015"];

const steps = [
  { id: 1, label: "Upload Papers" },
  { id: 2, label: "Configure" },
  { id: 3, label: "Processing" },
  { id: 4, label: "Results" },
];

export default function AnalyzePage() {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [syllabusText, setSyllabusText] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("Computer Science");
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const [progressMsg, setProgressMsg] = useState("");
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles: UploadedFile[] = accepted.map((f) => ({
      id: Math.random().toString(36).slice(2),
      name: f.name,
      size: f.size,
      year: years[Math.floor(Math.random() * 4)],
      subject: selectedSubject,
      status: "pending",
      fileObj: f,
    }));
    setFiles((prev) => [...prev, ...newFiles]);
    toast.success(`${accepted.length} file(s) added`);
  }, [selectedSubject]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "image/*": [".png", ".jpg", ".jpeg"] },
    maxSize: 20 * 1024 * 1024,
    onDropRejected: () => toast.error("File too large or unsupported format"),
  });

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const updateFileYear = (id: string, year: string) => {
    setFiles((prev) => prev.map((f) => f.id === id ? { ...f, year } : f));
  };

  const updateFileSubject = (id: string, subject: string) => {
    setFiles((prev) => prev.map((f) => f.id === id ? { ...f, subject } : f));
  };

  const progressMessages = [
    "Extracting text from PDFs...",
    "Identifying question boundaries...",
    "Mapping topics with AI...",
    "Calculating frequency scores...",
    "Cross-referencing syllabus...",
    "Generating study insights...",
    "Building visual analytics...",
    "Preparing your report...",
  ];

  const handleAnalyze = async () => {
    if (files.length === 0) {
      toast.error("Please upload at least one question paper");
      return;
    }

    setIsAnalyzing(true);
    setCurrentStep(3);
    setAnalysisProgress(10);
    setFiles((prev) => prev.map((f) => ({ ...f, status: "processing" as const })));

    const formData = new FormData();
    formData.append("subject", selectedSubject);
    formData.append("syllabus", syllabusText);
    files.forEach((f) => {
      if (f.fileObj) {
        formData.append("files", f.fileObj);
        formData.append("years", f.year); // Send year for each file
      }
    });

    try {
      // Simulate progress while waiting
      const progressInterval = setInterval(() => {
        setAnalysisProgress((p) => (p < 85 ? p + 5 : p));
      }, 800);

      const res = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      clearInterval(progressInterval);
      setAnalysisProgress(100);

      if (!res.ok) throw new Error("Failed to analyze");

      const data = await res.json();
      
      // Store dynamic data for dashboard
      localStorage.setItem("decodeX_analysis", JSON.stringify(data));

      setFiles((prev) => prev.map((f) => ({ ...f, status: "done" as const })));
      setCurrentStep(4);
      toast.success("Analysis complete! Redirecting...");
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);

    } catch (error) {
      console.error(error);
      toast.error("Analysis failed. Redirecting to demo data...");
      setFiles((prev) => prev.map((f) => ({ ...f, status: "error" as const })));
      setTimeout(() => {
        window.location.href = "/dashboard";
      }, 1500);
    }
  };

  const formatSize = (bytes: number) =>
    bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.round(bytes / 1024)} KB`;

  return (
    <div className="bg-mesh min-h-screen w-full">
      {/* NAV */}
      <nav className="glass-strong border-b border-white/5 sticky top-0 z-50">
        <div className="container flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
              <Brain size={16} className="text-white" />
            </div>
            <span className="font-bold text-lg gradient-text">DecodeX</span>
          </Link>
          <Link href="/dashboard">
            <button className="btn-secondary text-sm py-2 px-4">View Dashboard</button>
          </Link>
        </div>
      </nav>

      {/* Step Progress */}
      <div className="glass-strong border-b border-white/5">
        <div className="container py-4">
          <div className="flex items-center justify-center gap-2 overflow-x-auto">
            {steps.map((s, i) => (
              <div key={s.id} className="flex items-center gap-2 flex-shrink-0">
                <div className={`step-dot ${currentStep > s.id ? "completed" : currentStep === s.id ? "active" : "pending"}`}>
                  {currentStep > s.id ? <CheckCircle size={14} /> : s.id}
                </div>
                <span className={`text-sm font-medium ${currentStep >= s.id ? "text-slate-200" : "text-slate-600"}`}>
                  {s.label}
                </span>
                {i < steps.length - 1 && (
                  <div className={`w-8 h-px mx-1 ${currentStep > s.id ? "bg-indigo-500" : "bg-white/10"}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container py-10">
        <div className="max-w-4xl mx-auto">
          {/* STEP 1 — Upload */}
          {currentStep < 3 && (
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                <h1 className="text-3xl font-bold mb-2">Upload Question Papers</h1>
                <p className="text-slate-400">Support multiple years, subjects — PDF or image formats</p>
              </motion.div>

              {/* Subject selector */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex flex-col items-center">
                <label className="block text-sm text-slate-400 mb-2">Primary Subject</label>
                <div className="relative inline-block w-full max-w-sm">
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="appearance-none bg-[#111827] border border-white/10 w-full rounded-xl px-4 py-2.5 pr-10 text-sm text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {subjects.map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </motion.div>

              {/* Drop zone */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <div
                  {...getRootProps()}
                  className={`upload-zone ${isDragActive ? "drag-over" : ""}`}
                >
                  <input {...getInputProps()} />
                  <motion.div
                    animate={isDragActive ? { scale: 1.05 } : { scale: 1 }}
                    className="flex flex-col items-center gap-4"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center float">
                      <Upload size={28} className="text-indigo-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-lg mb-1">
                        {isDragActive ? "Drop your papers here!" : "Drag & Drop Question Papers"}
                      </p>
                      <p className="text-sm text-slate-500">PDF, PNG, JPG up to 20MB each • Multiple files supported</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="btn-primary text-sm py-2.5 px-6"
                      type="button"
                    >
                      Browse Files
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>

              {/* File list */}
              <AnimatePresence>
                {files.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-3"
                  >
                    <h3 className="font-semibold text-sm text-slate-400 uppercase tracking-wider">
                      {files.length} File(s) Queued
                    </h3>
                    {files.map((f, i) => (
                      <motion.div
                        key={f.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ delay: i * 0.05 }}
                        className="card flex items-center gap-4 py-3"
                      >
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                          <FileText size={18} className="text-indigo-400" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{f.name}</p>
                          <p className="text-xs text-slate-500">{formatSize(f.size)}</p>
                        </div>
                        {/* Year select */}
                        <select
                          value={f.year}
                          onChange={(e) => updateFileYear(f.id, e.target.value)}
                          className="bg-[#0d1117] border border-white/10 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                        >
                          {years.map((y) => <option key={y}>{y}</option>)}
                        </select>
                        {/* Subject select */}
                        <select
                          value={f.subject}
                          onChange={(e) => updateFileSubject(f.id, e.target.value)}
                          className="hidden sm:block bg-[#0d1117] border border-white/10 rounded-lg px-2 py-1 text-xs text-slate-300 focus:outline-none focus:border-indigo-500"
                        >
                          {subjects.map((s) => <option key={s}>{s}</option>)}
                        </select>
                        <div className={`tag text-xs ${f.status === "done" ? "tag-emerald" : f.status === "error" ? "tag-rose" : "tag-primary"}`}>
                          {f.status === "done" ? "✓ Done" : f.status === "error" ? "✗ Error" : "Pending"}
                        </div>
                        <button
                          onClick={() => removeFile(f.id)}
                          className="p-1 hover:text-rose-400 text-slate-500 transition-colors flex-shrink-0"
                        >
                          <X size={16} />
                        </button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Syllabus input */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="card"
              >
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen size={16} className="text-cyan-400" />
                  <h3 className="font-medium text-sm">Syllabus (Optional but Recommended)</h3>
                  <span className="tag tag-cyan text-xs">Boosts accuracy</span>
                </div>
                <textarea
                  value={syllabusText}
                  onChange={(e) => setSyllabusText(e.target.value)}
                  placeholder="Paste your official syllabus here... e.g., Unit 1: Arrays, Linked Lists, Stacks, Queues. Unit 2: Trees, Graphs, Heaps..."
                  rows={4}
                  className="w-full bg-[#0d1117] border border-white/10 rounded-xl p-4 text-sm text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/50 resize-none"
                />
              </motion.div>

              {/* Analyze button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="flex items-center justify-between gap-4"
              >
                <p className="text-sm text-slate-500">
                  {files.length === 0
                    ? "Upload at least one paper to proceed"
                    : `${files.length} paper(s) ready for analysis`}
                </p>
                <motion.button
                  onClick={handleAnalyze}
                  disabled={files.length === 0}
                  whileHover={files.length > 0 ? { scale: 1.04 } : {}}
                  whileTap={files.length > 0 ? { scale: 0.97 } : {}}
                  className={`btn-primary flex items-center gap-2 py-3 px-8 ${files.length === 0 ? "opacity-40 cursor-not-allowed" : ""}`}
                >
                  <Sparkles size={18} />
                  Analyze with AI
                  <ArrowRight size={16} />
                </motion.button>
              </motion.div>
            </div>
          )}

          {/* STEP 3 — Processing */}
          {currentStep === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className="w-24 h-24 rounded-full border-2 border-indigo-500/30 spin-slow absolute" />
                <div className="w-32 h-32 rounded-full border border-violet-500/20 spin-slow absolute" style={{ animationDirection: "reverse", animationDuration: "8s" }} />
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                  <Brain size={30} className="text-white pulse-glow" />
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-3">AI Analyzing Your Papers</h2>
              <p className="text-slate-400 mb-8 text-lg">{progressMsg}</p>

              {/* Progress bar */}
              <div className="max-w-md mx-auto mb-8">
                <div className="progress-bar">
                  <motion.div
                    className="progress-fill"
                    style={{ width: `${analysisProgress}%` }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-sm text-slate-500">
                  <span>Processing...</span>
                  <span>{analysisProgress}%</span>
                </div>
              </div>

              {/* File processing list */}
              <div className="max-w-md mx-auto space-y-3 text-left">
                {files.map((f) => (
                  <div key={f.id} className="card flex items-center gap-3 py-3">
                    {f.status === "done" ? (
                      <CheckCircle size={16} className="text-emerald-400 flex-shrink-0" />
                    ) : f.status === "processing" ? (
                      <Loader2 size={16} className="text-indigo-400 flex-shrink-0 animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-white/20 flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm truncate">{f.name}</p>
                      {f.questionsFound && (
                        <p className="text-xs text-emerald-400">{f.questionsFound} questions found</p>
                      )}
                    </div>
                    <span className="text-xs text-slate-500">{f.year}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 4 — Done */}
          {currentStep === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle size={36} className="text-emerald-400" />
              </motion.div>
              <h2 className="text-3xl font-bold mb-3">Analysis Complete!</h2>
              <p className="text-slate-400 mb-8">Redirecting you to your personalized dashboard...</p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "0.1s" }} />
                <div className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: "0.2s" }} />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
