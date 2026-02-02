
import React, { useState, useMemo, useEffect } from 'react';
import GradeForm from './components/GradeForm';
import GradeStats from './components/GradeStats';
import StudentTable from './components/StudentTable';
import { Student, ClassStats } from './types';
import { getAIPerformanceAnalysis } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const App: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Alice Johnson', subject: 'Mathematics', score: 92 },
    { id: '2', name: 'Bob Smith', subject: 'Science', score: 78 },
    { id: '3', name: 'Charlie Davis', subject: 'English', score: 85 },
    { id: '4', name: 'Diana Ross', subject: 'Mathematics', score: 65 },
  ]);

  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const stats = useMemo<ClassStats>(() => {
    if (students.length === 0) return { average: 0, highest: 0, lowest: 0, count: 0 };
    const scores = students.map(s => s.score);
    return {
      average: scores.reduce((a, b) => a + b, 0) / scores.length,
      highest: Math.max(...scores),
      lowest: Math.min(...scores),
      count: students.length,
    };
  }, [students]);

  const chartData = useMemo(() => {
    const intervals = [
      { name: '0-59', count: 0, color: '#ef4444' },
      { name: '60-69', count: 0, color: '#f97316' },
      { name: '70-79', count: 0, color: '#eab308' },
      { name: '80-89', count: 0, color: '#3b82f6' },
      { name: '90-100', count: 0, color: '#22c55e' },
    ];

    students.forEach(s => {
      if (s.score < 60) intervals[0].count++;
      else if (s.score < 70) intervals[1].count++;
      else if (s.score < 80) intervals[2].count++;
      else if (s.score < 90) intervals[3].count++;
      else intervals[4].count++;
    });

    return intervals;
  }, [students]);

  const handleAddStudent = (newStudent: Omit<Student, 'id'>) => {
    const student: Student = {
      ...newStudent,
      id: Math.random().toString(36).substr(2, 9),
    };
    setStudents([...students, student]);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const generateReport = async () => {
    setIsAnalyzing(true);
    try {
      const result = await getAIPerformanceAnalysis(students);
      setAiAnalysis(result);
    } catch (error) {
      console.error(error);
      setAiAnalysis('Failed to generate AI report.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-slate-900">EduTrack</h1>
            </div>
            <div className="text-sm text-slate-500 font-medium">Academic Year 2024-25</div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <header className="mb-8">
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Grade Management Dashboard</h2>
          <p className="text-slate-500 mt-2">Manage student performance and generate intelligent insights.</p>
        </header>

        <GradeStats stats={stats} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Main Controls & Table */}
          <div className="lg:col-span-2 space-y-8">
            <GradeForm onAdd={handleAddStudent} />
            <StudentTable students={students} onDelete={handleDeleteStudent} />
          </div>

          {/* Visualizations & AI Sidebar */}
          <div className="space-y-8">
            {/* Chart Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Grade Distribution</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Insights Card */}
            <div className="bg-indigo-900 p-6 rounded-2xl shadow-xl shadow-indigo-100 text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-10">
                 <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                   <path d="M12 2L4.5 20.29L5.21 21L12 18L18.79 21L19.5 20.29L12 2Z" />
                 </svg>
               </div>
               
               <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                 <svg className="w-5 h-5 text-indigo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                 </svg>
                 AI Pedagogy Insights
               </h3>
               <p className="text-indigo-200 text-sm mb-6">Let Gemini analyze your class grades to provide personalized feedback and intervention strategies.</p>
               
               <button
                 onClick={generateReport}
                 disabled={isAnalyzing || students.length === 0}
                 className="w-full bg-indigo-500 hover:bg-indigo-400 disabled:bg-indigo-800 disabled:opacity-50 text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
               >
                 {isAnalyzing ? (
                   <>
                     <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                     </svg>
                     Analyzing Data...
                   </>
                 ) : (
                   'Generate Analysis'
                 )}
               </button>

               {aiAnalysis && (
                 <div className="mt-6 p-4 bg-indigo-950/50 rounded-xl text-sm leading-relaxed border border-indigo-700/50 max-h-[400px] overflow-y-auto custom-scrollbar">
                    <div className="prose prose-invert prose-sm">
                      {aiAnalysis.split('\n').map((line, i) => (
                        <p key={i} className="mb-2">{line}</p>
                      ))}
                    </div>
                 </div>
               )}
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
        <p>&copy; 2025 EduTrack Systems. All grades secured with educational-grade encryption.</p>
      </footer>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
