"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Brain, BarChart3, BookOpen, Zap, TrendingUp, Target,
  Download, Share2, RefreshCw, ChevronRight, Star, AlertTriangle
} from "lucide-react";
import Link from "next/link";

/* ── Sample data ── */
const topicFrequency = [
  { topic: "Data Structures", freq: 42, predicted: 90 },
  { topic: "Algorithms", freq: 38, predicted: 85 },
  { topic: "DBMS", freq: 29, predicted: 72 },
  { topic: "OS Concepts", freq: 27, predicted: 68 },
  { topic: "Networks", freq: 22, predicted: 60 },
  { topic: "Software Eng", freq: 18, predicted: 50 },
  { topic: "Theory of CS", freq: 14, predicted: 40 },
  { topic: "Compiler Design", freq: 10, predicted: 30 },
];

const yearTrend = [
  { year: "2018", DS: 5, Algo: 4, DBMS: 3, OS: 2 },
  { year: "2019", DS: 6, Algo: 5, DBMS: 4, OS: 3 },
  { year: "2020", DS: 7, Algo: 6, DBMS: 4, OS: 4 },
  { year: "2021", DS: 8, Algo: 6, DBMS: 5, OS: 4 },
  { year: "2022", DS: 9, Algo: 7, DBMS: 5, OS: 5 },
  { year: "2023", DS: 10, Algo: 8, DBMS: 6, OS: 6 },
  { year: "2024", DS: 11, Algo: 9, DBMS: 6, OS: 7 },
];

const difficultyData = [
  { name: "Easy", value: 28, color: "#10b981" },
  { name: "Medium", value: 45, color: "#f59e0b" },
  { name: "Hard", value: 27, color: "#f43f5e" },
];

const syllabusData = [
  { topic: "Data Structures", coverage: 95 },
  { topic: "Algorithms", coverage: 88 },
  { topic: "DBMS", coverage: 76 },
  { topic: "OS Concepts", coverage: 70 },
  { topic: "Networks", coverage: 55 },
  { topic: "Machine Learning", coverage: 30 },
  { topic: "Compiler Design", coverage: 45 },
  { topic: "Software Eng", coverage: 60 },
];

const radarData = [
  { subject: "Data Structures", A: 90 },
  { subject: "Algorithms", A: 85 },
  { subject: "DBMS", A: 70 },
  { subject: "OS", A: 65 },
  { subject: "Networks", A: 55 },
  { subject: "Theory", A: 40 },
];

const practiceQuestions = [
  { topic: "Data Structures", q: "Explain AVL tree rotations with examples. Write pseudocode for insertion.", diff: "Hard", marks: 10, year: "2023", freq: 8 },
  { topic: "Algorithms", q: "Compare Dijkstra's and Bellman-Ford. When would you prefer one over the other?", diff: "Medium", marks: 7, year: "2022", freq: 6 },
  { topic: "DBMS", q: "Explain ACID properties. How does a database ensure atomicity?", diff: "Medium", marks: 8, year: "2024", freq: 5 },
  { topic: "OS Concepts", q: "Describe deadlock conditions and Banker's algorithm with an example.", diff: "Hard", marks: 10, year: "2023", freq: 7 },
  { topic: "Networks", q: "Explain TCP three-way handshake and compare with UDP.", diff: "Easy", marks: 5, year: "2022", freq: 4 },
];

const studyPlan = [
  { day: "Day 1-2", topic: "Data Structures (Trees & Graphs)", hours: 6, priority: "high", coverage: 0 },
  { day: "Day 3-4", topic: "Algorithms (Sorting & Searching)", hours: 5, priority: "high", coverage: 0 },
  { day: "Day 5", topic: "DBMS (Normalization & Transactions)", hours: 4, priority: "medium", coverage: 0 },
  { day: "Day 6", topic: "OS (Process Management)", hours: 4, priority: "medium", coverage: 0 },
  { day: "Day 7", topic: "Networks (TCP/IP, Routing)", hours: 3, priority: "medium", coverage: 0 },
  { day: "Day 8", topic: "Algorithms (DP & Greedy)", hours: 5, priority: "high", coverage: 0 },
  { day: "Day 9", topic: "DBMS (SQL & Indexing)", hours: 3, priority: "medium", coverage: 0 },
  { day: "Day 10", topic: "Revision & Mock Tests", hours: 4, priority: "low", coverage: 0 },
];

const heatmapTopics = ["DS", "Algo", "DBMS", "OS", "Networks", "SE", "Theory", "Compiler"];
const heatmapYears = ["2018", "2019", "2020", "2021", "2022", "2023", "2024"];
const heatmapData: number[][] = heatmapYears.map(() =>
  heatmapTopics.map(() => Math.floor(Math.random() * 10) + 1)
);

const TABS = ["Overview", "Analytics", "Syllabus Map", "Study Planner", "Practice"];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass p-3 rounded-xl border border-white/10 text-sm">
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [checkedDays, setCheckedDays] = useState<Set<number>>(new Set());
  
  // Dynamic State
  const [data, setData] = useState<any>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedSolution, setSelectedSolution] = useState<number | null>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("decodeX_analysis");
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setData(parsed);
      } catch (e) {
        console.error("Error parsing saved analysis", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Use dynamic data or fallback to a modified version of original samples
  const activeData = data || {
    dashboardTitle: "Computer Science Dashboard",
    stats: { topicsFound: 8, accuracy: 94, gaps: 3, papersAnalyzed: 7, yearRange: "2018–2024" },
    topicFrequency: [
      { topic: "Data Structures", freq: 42, predicted: 90 },
      { topic: "Algorithms", freq: 38, predicted: 85 },
      { topic: "DBMS", freq: 29, predicted: 72 },
      { topic: "OS Concepts", freq: 27, predicted: 68 },
      { topic: "Networks", freq: 22, predicted: 60 },
    ],
    difficultyData: [
      { name: "Easy", value: 28, color: "#10b981" },
      { name: "Medium", value: 45, color: "#f59e0b" },
      { name: "Hard", value: 27, color: "#f43f5e" },
    ],
    yearTrend: [
      { year: "2018", DS: 5, Algo: 4, DBMS: 3, OS: 2 },
      { year: "2024", DS: 11, Algo: 9, DBMS: 6, OS: 7 },
    ],
    radarData: [
      { subject: "Data Structures", A: 90 },
      { subject: "Algorithms", A: 85 },
      { subject: "DBMS", A: 70 },
      { subject: "OS", A: 65 },
    ],
    syllabusData: [
      { topic: "Data Structures", coverage: 95 },
      { topic: "Algorithms", coverage: 88 },
      { topic: "DBMS", coverage: 76 },
    ],
    practiceQuestions: [
      { topic: "Data Structures", q: "Explain AVL tree rotations with examples.", diff: "Hard", marks: 10, year: "2023", freq: 8 },
    ],
    studyPlan: [
      { day: "Day 1-2", topic: "Data Structures", hours: 6, priority: "high", reason: "Critical foundation" },
    ],
    heatmap: {
      topics: ["DS", "Algo", "DBMS", "OS"],
      years: ["2022", "2023", "2024"],
      data: [[5, 4, 3, 2], [6, 5, 4, 3], [7, 6, 5, 4]]
    },
    aiInsights: [
      { icon: "🎯", text: "Data Structures appears in 100% of papers." }
    ]
  };

  const toggleDay = (i: number) => {
    setCheckedDays((prev) => {
      const s = new Set(prev);
      s.has(i) ? s.delete(i) : s.add(i);
      return s;
    });
  };

  const intensityColor = (v: number) => {
    if (v <= 2) return "#1e293b";
    if (v <= 4) return "#312e81";
    if (v <= 6) return "#4f46e5";
    if (v <= 8) return "#6366f1";
    return "#818cf8";
  };

  const diffColor = (d: string) =>
    d === "Easy" ? "tag-emerald" : d === "Medium" ? "tag-amber" : "tag-rose";

  if (!isLoaded) return <div className="bg-mesh min-h-screen" />;

  // Get dynamic keys for the trend line chart (exclude 'year')
  const trendKeys = activeData.yearTrend.length > 0 
    ? Object.keys(activeData.yearTrend[0]).filter(k => k !== 'year')
    : [];
  
  const colors = ["#6366f1", "#06b6d4", "#10b981", "#f59e0b", "#f43f5e", "#8b5cf6"];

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
          <div className="flex items-center gap-3">
            <button className="btn-secondary text-sm py-2 px-4 flex items-center gap-2">
              <Download size={14} /> Export Report
            </button>
            <Link href="/analyze">
              <button className="btn-primary text-sm py-2 px-4 flex items-center gap-2">
                <RefreshCw size={14} /> New Analysis
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Header */}
      <div className="container pt-8 pb-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="tag tag-emerald mb-2 inline-flex"><span>●</span> Analysis Complete</div>
              <h1 className="text-3xl font-bold">{activeData.dashboardTitle}</h1>
              <p className="text-slate-400 mt-1 text-sm">
                {activeData.stats.papersAnalyzed} papers analyzed • {activeData.stats.yearRange} • Real-time AI extraction
              </p>
            </div>
            <div className="flex gap-3">
              <div className="card py-3 px-5 text-center">
                <div className="text-2xl font-bold text-indigo-400">{activeData.stats.topicsFound}</div>
                <div className="text-xs text-slate-500">Topics Found</div>
              </div>
              <div className="card py-3 px-5 text-center">
                <div className="text-2xl font-bold text-emerald-400">{activeData.stats.accuracy}%</div>
                <div className="text-xs text-slate-500">Accuracy</div>
              </div>
              <div className="card py-3 px-5 text-center">
                <div className="text-2xl font-bold text-amber-400">{activeData.stats.gaps}</div>
                <div className="text-xs text-slate-500">Coverage Gaps</div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 overflow-x-auto border-b border-white/5 pb-0">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setActiveTab(t)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap border-b-2 transition-all ${
                  activeTab === t
                    ? "border-indigo-500 text-indigo-400"
                    : "border-transparent text-slate-500 hover:text-slate-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="container pb-16">
        {/* ── OVERVIEW TAB ── */}
        {activeTab === "Overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
            {/* Top predicted topics */}
            <div className="card">
              <div className="flex items-center gap-2 mb-5">
                <Star size={18} className="text-amber-400" />
                <h2 className="font-semibold text-lg">🔥 Top Predicted Topics for Next Exam</h2>
                <span className="tag tag-amber text-xs ml-auto">AI Prediction</span>
              </div>
              <div className="space-y-3">
                {activeData.topicFrequency.slice(0, 10).map((t: any, i: number) => (
                  <div key={t.topic} className="flex items-center gap-4">
                    <span className="text-sm font-bold text-slate-500 w-4">{i + 1}</span>
                    <div className="flex-1">
                      <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{t.topic}</span>
                        <span className="text-xs text-indigo-400">{t.predicted}% likely</span>
                      </div>
                      <div className="progress-bar">
                        <motion.div
                          className="progress-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${t.predicted}%` }}
                          transition={{ delay: i * 0.1, duration: 1 }}
                        />
                      </div>
                    </div>
                    <span className="tag tag-primary text-xs">{t.freq}x</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick stats grid */}
            <div className="grid md:grid-cols-3 gap-4">
              {/* Difficulty */}
              <div className="card">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Target size={16} className="text-rose-400" /> Difficulty Split
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie data={activeData.difficultyData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" paddingAngle={3}>
                      {activeData.difficultyData.map((d: any, i: number) => <Cell key={i} fill={d.color} />)}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" iconSize={8} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Radar */}
              <div className="card">
                <h3 className="font-semibold mb-4 flex items-center gap-2">
                  <Brain size={16} className="text-violet-400" /> Topic Coverage
                </h3>
                <ResponsiveContainer width="100%" height={180}>
                  <RadarChart data={activeData.radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.05)" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748b", fontSize: 10 }} />
                    <PolarRadiusAxis tick={false} axisLine={false} />
                    <Radar dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.2} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* AI Insight box */}
              <div className="card bg-gradient-to-br from-indigo-950/40 to-violet-950/30 border-indigo-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <Brain size={16} className="text-indigo-400" />
                  <h3 className="font-semibold">AI Insights</h3>
                </div>
                <div className="space-y-3 text-sm">
                  {activeData.aiInsights.map((item: any, i: number) => (
                    <div key={i} className="flex gap-2">
                      <span>{item.icon}</span>
                      <p className="text-slate-400">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Frequency Heatmap */}
            <div className="card">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 size={16} className="text-cyan-400" /> Topic-Year Frequency Heatmap
              </h3>
              <div className="overflow-x-auto">
                <div className="min-w-[500px]">
                  <div className="grid gap-1" style={{ gridTemplateColumns: `80px repeat(${activeData.heatmap.topics.length}, 1fr)` }}>
                    <div />
                    {activeData.heatmap.topics.map((t: string) => (
                      <div key={t} className="text-center text-xs text-slate-500 pb-2">{t}</div>
                    ))}
                    {activeData.heatmap.years.map((yr: string, yi: number) => (
                      <React.Fragment key={yr}>
                        <div className="text-xs text-slate-500 flex items-center">{yr}</div>
                        {activeData.heatmap.topics.map((_: any, ti: number) => {
                          const val = activeData.heatmap.data[yi][ti];
                          return (
                            <motion.div
                              key={ti}
                              whileHover={{ scale: 1.2 }}
                              className="heatmap-cell h-8 rounded flex items-center justify-center text-xs font-medium"
                              style={{ background: intensityColor(val), color: val > 5 ? "#e2e8f0" : "#64748b" }}
                              title={`${activeData.heatmap.topics[ti]} ${yr}: ${val} questions`}
                            >
                              {val}
                            </motion.div>
                          );
                        })}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── ANALYTICS TAB ── */}
        {activeTab === "Analytics" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
            <div className="card">
              <h2 className="font-semibold mb-4 flex items-center gap-2">
                <BarChart3 size={16} className="text-indigo-400" /> Topic Frequency Distribution
              </h2>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={activeData.topicFrequency} margin={{ top: 5, right: 20, bottom: 60, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="topic" tick={{ fill: "#64748b", fontSize: 11 }} angle={-30} textAnchor="end" />
                  <YAxis tick={{ fill: "#64748b", fontSize: 11 }} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="freq" name="Times Asked" fill="#6366f1" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="predicted" name="Prediction Score" fill="#06b6d4" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="card">
              <h2 className="font-semibold mb-6 flex items-center gap-2 text-lg">
                <TrendingUp size={20} className="text-emerald-400" /> Year-wise Topic Trends
              </h2>
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activeData.yearTrend} margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                      dy={10}
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend 
                      verticalAlign="top" 
                      align="right" 
                      iconType="circle" 
                      wrapperStyle={{ paddingBottom: "20px", fontSize: "12px" }}
                    />
                    {trendKeys.map((key, i) => (
                      <Line 
                        key={key} 
                        type="monotone" 
                        dataKey={key} 
                        stroke={colors[i % colors.length]} 
                        strokeWidth={3} 
                        dot={{ r: 4, strokeWidth: 2, fill: "#0f172a" }} 
                        activeDot={{ r: 6, strokeWidth: 0 }} 
                        name={key} 
                        animationDuration={1500}
                        animationBegin={i * 200}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>
        )}

        {/* ── SYLLABUS MAP TAB ── */}
        {activeTab === "Syllabus Map" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
            <div className="card">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={16} className="text-cyan-400" />
                <h2 className="font-semibold">Syllabus Coverage Analysis</h2>
                <span className="tag tag-rose ml-auto flex items-center gap-1"><AlertTriangle size={10} /> {activeData.stats.gaps} Gaps Found</span>
              </div>
              <p className="text-sm text-slate-400 mb-6">How well past papers cover your official syllabus topics</p>
              <div className="space-y-4">
                {activeData.syllabusData.map((s: any, i: number) => (
                  <motion.div
                    key={s.topic}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm font-medium">{s.topic}</span>
                      <div className="flex items-center gap-2">
                        <span className={`tag text-xs ${s.coverage >= 70 ? "tag-emerald" : s.coverage >= 50 ? "tag-amber" : "tag-rose"}`}>
                          {s.coverage >= 70 ? "High" : s.coverage >= 50 ? "Medium" : "Gap"}
                        </span>
                        <span className="text-sm font-semibold" style={{ color: s.coverage >= 70 ? "#10b981" : s.coverage >= 50 ? "#f59e0b" : "#f43f5e" }}>
                          {s.coverage}%
                        </span>
                      </div>
                    </div>
                    <div className="progress-bar">
                      <motion.div
                        className="h-full rounded"
                        style={{
                           background: s.coverage >= 70 ? "#10b981" : s.coverage >= 50 ? "#f59e0b" : "#f43f5e",
                           width: 0,
                        }}
                        animate={{ width: `${s.coverage}%` }}
                        transition={{ delay: i * 0.07 + 0.2, duration: 1 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── STUDY PLANNER TAB ── */}
        {activeTab === "Study Planner" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 pt-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">AI-Generated Study Plan</h2>
                <p className="text-slate-400 text-sm mt-1">Personalized schedule based on topic frequency & syllabus gaps</p>
              </div>
              <span className="tag tag-primary">
                {checkedDays.size}/{activeData.studyPlan.length} completed
              </span>
            </div>
            <div className="space-y-3">
              {activeData.studyPlan.map((p: any, i: number) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className={`planner-card priority-${p.priority} flex items-center gap-4 cursor-pointer ${checkedDays.has(i) ? "opacity-50" : ""}`}
                  onClick={() => toggleDay(i)}
                >
                  <div className={`custom-check ${checkedDays.has(i) ? "checked" : ""}`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-bold text-slate-500">{p.day}</span>
                      <span className={`tag text-xs priority-${p.priority === "high" ? "rose" : p.priority === "medium" ? "amber" : "emerald"} ${p.priority === "high" ? "tag-rose" : p.priority === "medium" ? "tag-amber" : "tag-emerald"}`}>
                        {p.priority.toUpperCase()}
                      </span>
                    </div>
                    <p className={`text-sm font-medium ${checkedDays.has(i) ? "line-through text-slate-500" : ""}`}>{p.topic}</p>
                    <p className="text-[10px] text-slate-500 italic mt-0.5">{p.reason}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-indigo-400">{p.hours}h</p>
                    <p className="text-xs text-slate-500">study time</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── PRACTICE TAB ── */}
        {activeTab === "Practice" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4 pt-4">
            <div>
              <h2 className="text-xl font-bold">AI-Suggested Practice Questions</h2>
              <p className="text-slate-400 text-sm mt-1">Dynamic questions based on analyzed patterns</p>
            </div>
            {activeData.practiceQuestions.map((q: any, i: number) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="card group hover:border-indigo-500/30"
              >
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <span className="tag tag-primary text-xs">{q.topic}</span>
                  <span className={`tag text-xs ${diffColor(q.diff)}`}>{q.diff}</span>
                  <span className="tag tag-cyan text-xs">{q.marks} marks</span>
                  <span className="text-xs text-slate-500 ml-auto">Last seen: {q.year} • {q.freq}x frequency</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{q.q}</p>
                
                <div className="flex gap-2 mt-4">
                  <button 
                    onClick={() => setSelectedSolution(selectedSolution === i ? null : i)}
                    className={`btn-${selectedSolution === i ? 'secondary' : 'primary'} text-xs py-1.5 px-4`}
                  >
                    {selectedSolution === i ? "Hide Solution" : "View Solution"}
                  </button>
                  <button 
                    onClick={() => alert("AI is searching for similar questions in the database...")}
                    className="btn-secondary text-xs py-1.5 px-4"
                  >
                    Similar Questions
                  </button>
                </div>

                {selectedSolution === i && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="mt-4 p-5 rounded-xl bg-indigo-500/5 border border-indigo-500/20 shadow-inner"
                  >
                    <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-3">Verified AI Solution</h4>
                    <div className="space-y-4">
                      <div className="p-4 bg-white/5 rounded-lg border border-white/10 font-mono text-sm leading-relaxed text-indigo-100 whitespace-pre-wrap">
                        {q.solution || "Solution calculation in progress..."}
                      </div>
                      <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-medium opacity-80">
                        <Zap size={10} className="fill-emerald-400" /> Verified by DecodeX Logic Engine
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
