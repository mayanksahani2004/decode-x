# DecodeX - AI Exam Intelligence Platform

![DecodeX Logo](https://raw.githubusercontent.com/lucide-react/lucide/main/icons/brain-circuit.svg)

**DecodeX** is a production-grade, AI-powered exam preparation platform designed to help students "decode" competitive exams like NIMCET, JEE, NEET, and more. By analyzing previous year papers, DecodeX provides data-driven insights, predicts future trends, and generates personalized study plans.

## 🚀 Features

### 1. **AI-Powered Paper Analysis**
- Upload multiple PDF question papers.
- Automatic text extraction and semantic analysis using **Gemini 2.0 Flash** and **Gemini 1.5 Flash**.
- Dual-provider failover system (OpenRouter + Google AI) for 99.9% reliability.

### 2. **Dynamic Insights Dashboard**
- **Topic Frequency Distribution**: Visualize which topics dominate the exam.
- **Year-wise Topic Trends**: Track how the importance of subjects (like Calculus vs. Algebra) evolves over time with premium smooth-curve visualizations.
- **Difficulty Split**: Understand the ratio of Easy, Medium, and Hard questions in the past papers.

### 3. **High-Value Predictions**
- **Top 10 Ranked Topics**: AI-predicted topics for the next exam, ranked by probability.
- **Syllabus Mapping**: Automatic gap analysis between past papers and your official syllabus.

### 4. **AI Practice Engine**
- **Competitive Exam Level Questions**: No basic school-level fillers. Get serious NIMCET/JEE difficulty problems.
- **Dynamic Solutions**: Instant, step-by-step mathematical and logic derivations for every suggested question.
- **Similar Questions**: AI-powered pattern matching to find related problems in our database.

### 5. **Personalized Study Planner**
- Automatically generated schedules based on your specific exam date and analyzed gaps.

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), Tailwind CSS, Framer Motion (for premium animations).
- **Charts**: Recharts (Customized for Dark Mode aesthetics).
- **AI/LLM**: Google Gemini API, OpenRouter (Gemini 2.0 Flash).
- **PDF Processing**: `pdf-parse` for server-side text extraction.
- **Icons**: Lucide React.

## 📦 Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/decodex.git
   cd decodex
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add your API keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the platform.

## 🛡️ Architecture: The Ultimate Failover System

DecodeX implements a triple-layer safety net to ensure students always get their analysis:
1. **Primary**: OpenRouter (Gemini 2.0 Flash) for cutting-edge accuracy.
2. **Secondary**: Direct Google Gemini API (Gemini 1.5 Flash) if OpenRouter is busy.
3. **Tertiary**: Subject-Aware Smart Mock Engine that generates high-fidelity data based on official syllabus if all AI providers are unreachable.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for students by [Your Name/DecodeX Team]
