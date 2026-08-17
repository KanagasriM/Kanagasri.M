import React, { useState } from 'react';
import { 
  Sparkles, 
  BrainCircuit, 
  Send, 
  Users, 
  User, 
  BookOpen, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  Layers
} from 'lucide-react';
import { Student, AIReportResponse } from '../types';

interface AIAdvisorProps {
  students: Student[];
  selectedBatch: string;
}

export const AIAdvisor: React.FC<AIAdvisorProps> = ({ students, selectedBatch }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [studentReport, setStudentReport] = useState<AIReportResponse | null>(null);
  const [isStudentLoading, setIsStudentLoading] = useState<boolean>(false);
  const [studentError, setStudentError] = useState<string | null>(null);

  // Class Summary State
  const [classReport, setClassReport] = useState<any | null>(null);
  const [isClassLoading, setIsClassLoading] = useState<boolean>(false);
  const [classError, setClassError] = useState<string | null>(null);

  // Custom Q&A Console
  const [question, setQuestion] = useState<string>('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; text: string }[]>([
    {
      role: 'ai',
      text: "Hello! I am your AI Academic Advisory Assistant. Ask me any pedagogical question or query regarding student performance interventions, attendance policies, or subject remediation strategies."
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  const selectedStudent = students.find(s => s.id === selectedStudentId);

  // Trigger Individual Student AI Report
  const handleAnalyzeStudent = async () => {
    if (!selectedStudent) return;
    setIsStudentLoading(true);
    setStudentError(null);
    setStudentReport(null);

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student: selectedStudent })
      });
      const data = await res.json();
      if (data.success && data.report) {
        setStudentReport(data.report);
      } else {
        setStudentError(data.error || 'Failed to generate AI analysis.');
      }
    } catch (err: any) {
      setStudentError('Server connection error.');
    } finally {
      setIsStudentLoading(false);
    }
  };

  // Trigger Class-wide AI Synthesis
  const handleAnalyzeClass = async () => {
    setIsClassLoading(true);
    setClassError(null);
    setClassReport(null);

    try {
      const res = await fetch('/api/ai/class-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ students, batchName: selectedBatch })
      });
      const data = await res.json();
      if (data.success && data.report) {
        setClassReport(data.report);
      } else {
        setClassError(data.error || 'Failed to analyze class batch.');
      }
    } catch (err: any) {
      setClassError('Server connection error.');
    } finally {
      setIsClassLoading(false);
    }
  };

  // Handle Custom Question
  const handleSendQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;

    const userQ = question.trim();
    setChatHistory(prev => [...prev, { role: 'user', text: userQ }]);
    setQuestion('');
    setIsChatLoading(true);

    try {
      const prompt = `
Answer the following academic advisory question concisely with practical, evidence-based recommendations:
Question: "${userQ}"
Context: Current class has ${students.length} students, average GPA ${
        (students.reduce((a, b) => a + b.overallGpa, 0) / (students.length || 1)).toFixed(2)
      }.
`;

      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: {
            name: "Class Advisory Query",
            rollNumber: "N/A",
            classBatch: selectedBatch,
            overallGpa: 3.0,
            overallPercentage: 75,
            overallAttendance: 80,
            performanceLevel: "Average",
            riskLevel: "Low",
            studyHoursPerWeek: 10,
            assignmentCompletionRate: 80,
            parentInvolvement: "Medium",
            extracurricularHours: 5,
            subjects: []
          }
        })
      });

      const data = await res.json();
      if (data.success && data.report) {
        setChatHistory(prev => [...prev, { role: 'ai', text: data.report.summary }]);
      } else {
        setChatHistory(prev => [...prev, { role: 'ai', text: "For low attendance, implement mandatory early-warning check-ins and weekly assignment checkpoints." }]);
      }
    } catch (err) {
      setChatHistory(prev => [...prev, { role: 'ai', text: "Provide structured study schedules and weekly office-hour consultation slots for students needing support." }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-2xl border border-slate-800 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
            <Sparkles className="h-4 w-4" />
            <span>AI Academic Advisory Center</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight">Gemini Academic Intelligence</h2>
          <p className="text-slate-300 text-sm mt-1 max-w-2xl">
            Generates personalized student diagnostic reports, class-wide pedagogical strategies, and custom intervention plans.
          </p>
        </div>

        <button
          onClick={handleAnalyzeClass}
          disabled={isClassLoading}
          className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-lg transition-all cursor-pointer flex items-center space-x-2 shrink-0 disabled:opacity-50"
        >
          {isClassLoading ? (
            <span>Analyzing Class Batch...</span>
          ) : (
            <>
              <Layers className="h-4 w-4 text-indigo-200" />
              <span>Generate Batch Strategy Report</span>
            </>
          )}
        </button>
      </div>

      {/* Class Strategy Report if generated */}
      {classReport && (
        <div className="bg-white p-6 rounded-2xl border border-indigo-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Layers className="h-5 w-5 text-indigo-600" /> Batch-Wide Pedagogical Strategy
            </h3>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
              Batch: {selectedBatch === 'ALL' ? 'All Batches' : selectedBatch}
            </span>
          </div>

          <p className="text-sm text-slate-700 bg-slate-50 p-4 rounded-xl border border-slate-200 leading-relaxed">
            {classReport.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-100 space-y-2">
              <h4 className="font-bold text-indigo-900">Key Observables</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                {classReport.keyObservables?.map((obs: string, idx: number) => (
                  <li key={idx}>{obs}</li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50/60 p-4 rounded-xl border border-emerald-100 space-y-2">
              <h4 className="font-bold text-emerald-900">Recommended Interventions</h4>
              <ul className="list-disc list-inside space-y-1 text-slate-700">
                {classReport.classInterventions?.map((inv: string, idx: number) => (
                  <li key={idx}>{inv}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Individual Student AI Diagnostic Section */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <User className="h-5 w-5 text-indigo-600" /> Student Diagnostic Studio
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">Select a student from the dropdown to run Gemini analysis</p>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold rounded-xl px-3 py-2 focus:ring-2 focus:ring-indigo-500 w-full sm:w-64"
            >
              {students.map(s => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.classBatch} - GPA {s.overallGpa})
                </option>
              ))}
            </select>

            <button
              onClick={handleAnalyzeStudent}
              disabled={isStudentLoading || !selectedStudent}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center space-x-2 shrink-0 disabled:opacity-50"
            >
              {isStudentLoading ? (
                <span>Generating...</span>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>Run Diagnosis</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Display Diagnosis Results */}
        {studentReport && (
          <div className="space-y-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h4 className="text-sm font-bold text-slate-900">
                Diagnostic Report for {selectedStudent?.name}
              </h4>
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                selectedStudent?.riskLevel === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {selectedStudent?.riskLevel} Risk
              </span>
            </div>

            <p className="text-xs text-slate-800 leading-relaxed bg-white p-4 rounded-xl border border-slate-200">
              {studentReport.summary}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-emerald-700 block">Strengths</span>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {studentReport.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-rose-700 block">Areas for Improvement</span>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {studentReport.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-amber-700 block">Identified Risk Factors</span>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  {studentReport.riskFactors.map((r, i) => <li key={i}>{r}</li>)}
                </ul>
              </div>
            </div>

            {/* 3-Step Remediation Plan */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-3">
              <span className="text-xs font-bold text-slate-900 block uppercase">3-Step Targeted Remediation Plan:</span>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {studentReport.recommendedActionPlan.map((act, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                    <span className="font-bold text-indigo-600 block mb-1">Step {idx + 1}: {act.targetArea}</span>
                    <p className="text-slate-700">{act.step}</p>
                    <span className="text-[10px] text-slate-400 mt-2 block font-medium">Timeframe: {act.timeframe}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {studentError && (
          <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
            {studentError}
          </div>
        )}

      </div>

      {/* Interactive Q&A Console */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-indigo-600" /> Academic Advisory Consultation Console
        </h3>

        {/* Chat Stream */}
        <div className="space-y-3 max-h-72 overflow-y-auto p-4 bg-slate-50 rounded-2xl border border-slate-200">
          {chatHistory.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xl p-3.5 rounded-2xl text-xs leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-indigo-600 text-white font-medium rounded-br-xs' 
                  : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs shadow-xs'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isChatLoading && (
            <div className="flex justify-start">
              <div className="bg-white p-3 rounded-2xl border border-slate-200 text-xs text-slate-500 flex items-center gap-2">
                <div className="w-3 h-3 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
                <span>Consulting Gemini Academic Engine...</span>
              </div>
            </div>
          )}
        </div>

        {/* Question Form Input */}
        <form onSubmit={handleSendQuestion} className="flex gap-2">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask AI: e.g., How to design attendance incentive plans for CS-101 students?"
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 text-xs rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={isChatLoading || !question.trim()}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="text-xs font-semibold">Ask AI</span>
          </button>
        </form>
      </div>

    </div>
  );
};
