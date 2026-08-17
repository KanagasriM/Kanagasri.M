import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  X, 
  Sparkles, 
  BookOpen, 
  AlertCircle, 
  AlertTriangle,
  CheckCircle2, 
  Award, 
  ChevronRight, 
  User, 
  TrendingUp, 
  Check, 
  Clock, 
  FileText 
} from 'lucide-react';
import { Student, AIReportResponse } from '../types';
import { calculateSubjectTotal } from '../utils/analysisEngine';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';

interface StudentDirectoryProps {
  students: Student[];
  selectedStudent: Student | null;
  onSelectStudent: (student: Student | null) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedBatch: string;
  setSelectedBatch: (b: string) => void;
}

export function isStudentAtRisk(student: Student): boolean {
  return student.riskLevel === 'High' || student.overallGpa < 2.5 || student.overallAttendance < 72 || student.overallPercentage < 65;
}

export const StudentDirectory: React.FC<StudentDirectoryProps> = ({
  students,
  selectedStudent,
  onSelectStudent,
  searchQuery,
  setSearchQuery,
  selectedBatch,
  setSelectedBatch
}) => {
  const [riskFilter, setRiskFilter] = useState<string>('ALL');
  const [aiReport, setAiReport] = useState<AIReportResponse | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const atRiskCount = students.filter(isStudentAtRisk).length;

  // Filter students by Search Query, Batch, and Risk Level
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          student.rollNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          student.email.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBatch = selectedBatch === 'ALL' || student.classBatch === selectedBatch;
    
    let matchesRisk = true;
    if (riskFilter === 'AT_RISK') {
      matchesRisk = isStudentAtRisk(student);
    } else if (riskFilter !== 'ALL') {
      matchesRisk = student.riskLevel === riskFilter;
    }

    return matchesSearch && matchesBatch && matchesRisk;
  });

  // Call server API for AI report on student
  const handleGenerateAiReport = async (student: Student) => {
    setIsAiLoading(true);
    setAiError(null);
    setAiReport(null);

    try {
      const response = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ student })
      });

      const data = await response.json();
      if (data.success && data.report) {
        setAiReport(data.report);
      } else {
        setAiError(data.error || 'Failed to parse AI report response.');
      }
    } catch (err: any) {
      console.error('AI Report fetch failed:', err);
      setAiError('Network or server error while contacting AI Advisor.');
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleCloseModal = () => {
    onSelectStudent(null);
    setAiReport(null);
    setAiError(null);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Search & Filter Header Bar */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, roll number or email..."
            className="pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 text-sm rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex items-center space-x-2 w-full md:w-auto overflow-x-auto">
          <span className="text-xs font-semibold text-slate-500 uppercase flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" /> Filter:
          </span>
          <button
            onClick={() => setRiskFilter('ALL')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
              riskFilter === 'ALL'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Students
          </button>
          
          <button
            onClick={() => setRiskFilter('AT_RISK')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
              riskFilter === 'AT_RISK'
                ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-500/30'
                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            At-Risk Only ({atRiskCount})
          </button>

          {['Low', 'Moderate', 'High'].map((rf) => (
            <button
              key={rf}
              onClick={() => setRiskFilter(rf)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                riskFilter === rf
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {rf} Risk
            </button>
          ))}
        </div>
      </div>

      {/* Student List Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            Student Roster <span className="text-sm font-normal text-slate-500">({filteredStudents.length} records)</span>
            {riskFilter === 'AT_RISK' && (
              <span className="text-xs bg-rose-100 text-rose-800 font-bold px-2.5 py-0.5 rounded-full border border-rose-200">
                Filtered: Failing Thresholds (GPA &lt; 2.5 / Att &lt; 72%)
              </span>
            )}
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50/80 border-b border-slate-100 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                <th className="py-3.5 px-6">Student Info & Status</th>
                <th className="py-3.5 px-4">Batch</th>
                <th className="py-3.5 px-4">GPA & Score</th>
                <th className="py-3.5 px-4">Attendance</th>
                <th className="py-3.5 px-4">Performance Tier</th>
                <th className="py-3.5 px-4">Risk Evaluation</th>
                <th className="py-3.5 px-6 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400">
                    No students found matching current filters.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => {
                  const atRisk = isStudentAtRisk(student);

                  return (
                    <tr 
                      key={student.id} 
                      className={`transition-colors ${
                        atRisk 
                          ? 'bg-rose-50/40 hover:bg-rose-50/70 border-l-4 border-l-rose-500' 
                          : 'hover:bg-slate-50/80'
                      }`}
                    >
                      
                      {/* Student Info */}
                      <td className="py-3.5 px-6">
                        <div className="flex items-center space-x-3">
                          <div className="relative">
                            <img 
                              src={student.avatar} 
                              alt={student.name} 
                              className={`w-10 h-10 rounded-full object-cover border shadow-xs ${
                                atRisk ? 'border-rose-400 ring-2 ring-rose-300/50' : 'border-slate-200'
                              }`} 
                            />
                            {atRisk && (
                              <span className="absolute -bottom-1 -right-1 p-0.5 bg-rose-600 text-white rounded-full text-[10px] shadow-2xs" title="At Risk Student">
                                <AlertTriangle className="h-3 w-3" />
                              </span>
                            )}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-slate-900">{student.name}</p>
                              {atRisk && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wide bg-rose-600 text-white shadow-xs shrink-0 animate-pulse">
                                  <AlertTriangle className="h-3 w-3 text-white" />
                                  AT RISK
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-500">{student.rollNumber} • {student.email}</p>
                          </div>
                        </div>
                      </td>

                      {/* Batch */}
                      <td className="py-3.5 px-4">
                        <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md text-xs">
                          {student.classBatch}
                        </span>
                      </td>

                      {/* GPA & Score */}
                      <td className="py-3.5 px-4">
                        <div>
                          <span className={`font-extrabold ${student.overallGpa < 2.5 ? 'text-rose-600' : 'text-slate-900'}`}>
                            {student.overallGpa}
                          </span>
                          <span className="text-xs text-slate-400"> / 4.0</span>
                          <p className="text-xs text-slate-500">{student.overallPercentage}% Avg Marks</p>
                        </div>
                      </td>

                      {/* Attendance */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 bg-slate-100 rounded-full h-2 overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                student.overallAttendance >= 80 ? 'bg-emerald-500' : student.overallAttendance >= 72 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                              style={{ width: `${student.overallAttendance}%` }}
                            />
                          </div>
                          <span className={`text-xs font-semibold ${student.overallAttendance < 72 ? 'text-rose-600 font-bold' : 'text-slate-700'}`}>
                            {student.overallAttendance}%
                          </span>
                        </div>
                      </td>

                      {/* Performance Tier */}
                      <td className="py-3.5 px-4">
                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          student.performanceLevel === 'Excellent' ? 'bg-emerald-100 text-emerald-800' :
                          student.performanceLevel === 'Good' ? 'bg-blue-100 text-blue-800' :
                          student.performanceLevel === 'Average' ? 'bg-amber-100 text-amber-800' :
                          'bg-rose-100 text-rose-800'
                        }`}>
                          {student.performanceLevel}
                        </span>
                      </td>

                      {/* Risk Status */}
                      <td className="py-3.5 px-4">
                        {atRisk ? (
                          <div className="flex flex-col gap-0.5">
                            <span className="inline-flex items-center gap-1 text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 border border-rose-300 shadow-2xs">
                              <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                              High At-Risk
                            </span>
                            <span className="text-[10px] font-semibold text-rose-600">
                              {student.overallGpa < 2.5 ? `Low GPA (${student.overallGpa})` : student.overallAttendance < 72 ? `Low Att. (${student.overallAttendance}%)` : `Low Marks (${student.overallPercentage}%)`}
                            </span>
                          </div>
                        ) : (
                          <span className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full ${
                            student.riskLevel === 'Low' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                            'bg-amber-50 text-amber-700 border border-amber-200'
                          }`}>
                            {student.riskLevel === 'Low' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />}
                            {student.riskLevel} Risk
                          </span>
                        )}
                      </td>

                      {/* Action */}
                      <td className="py-3.5 px-6 text-right">
                        <button
                          onClick={() => {
                            onSelectStudent(student);
                            setAiReport(null);
                          }}
                          className={`px-3 py-1.5 font-bold text-xs rounded-lg transition-colors cursor-pointer ${
                            atRisk 
                              ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-xs' 
                              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-700'
                          }`}
                        >
                          View Profile
                        </button>
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Student Profile Modal Drawer */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl relative p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center space-x-4">
                <img 
                  src={selectedStudent.avatar} 
                  alt={selectedStudent.name} 
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-indigo-100 shadow-sm"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-xl font-bold text-slate-900">{selectedStudent.name}</h2>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                      {selectedStudent.classBatch}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{selectedStudent.rollNumber} • {selectedStudent.email}</p>
                  
                  <div className="flex items-center space-x-3 mt-2 text-xs">
                    <span className="font-bold text-slate-900">GPA: <span className="text-indigo-600">{selectedStudent.overallGpa}</span></span>
                    <span className="text-slate-300">•</span>
                    <span className="font-bold text-slate-900">Attendance: <span className="text-emerald-600">{selectedStudent.overallAttendance}%</span></span>
                    <span className="text-slate-300">•</span>
                    <span className={`font-bold ${
                      selectedStudent.riskLevel === 'High' ? 'text-rose-600' : 'text-emerald-600'
                    }`}>
                      {selectedStudent.riskLevel} Risk
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-500 rounded-full transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* AI Diagnosis CTA Banner */}
            <div className="bg-gradient-to-r from-indigo-900 via-slate-900 to-indigo-950 p-5 rounded-2xl text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div>
                <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="h-4 w-4" />
                  <span>Gemini Academic AI Advisor</span>
                </div>
                <p className="text-sm text-slate-200 mt-1">
                  Generate AI diagnostic report, risk factor breakdown, and 3-step remediation strategy for {selectedStudent.name}.
                </p>
              </div>
              <button
                onClick={() => handleGenerateAiReport(selectedStudent)}
                disabled={isAiLoading}
                className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-md transition-all cursor-pointer whitespace-nowrap flex items-center space-x-2 shrink-0 disabled:opacity-50"
              >
                {isAiLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-amber-300" />
                    <span>Generate AI Diagnosis</span>
                  </>
                )}
              </button>
            </div>

            {/* Display AI Report if available */}
            {aiReport && (
              <div className="bg-indigo-50/70 border border-indigo-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-indigo-200/80 pb-3">
                  <h4 className="text-base font-bold text-indigo-950 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-indigo-600" />
                    AI Academic Diagnostic Report
                  </h4>
                  <span className="text-xs bg-indigo-200 text-indigo-900 font-bold px-2.5 py-0.5 rounded-full">
                    Gemini 3.6 Flash
                  </span>
                </div>

                <p className="text-sm text-slate-800 leading-relaxed italic bg-white p-3.5 rounded-xl border border-indigo-100">
                  "{aiReport.summary}"
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="bg-white p-4 rounded-xl border border-indigo-100 space-y-2">
                    <h5 className="font-bold text-emerald-800 flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-600" /> Key Strengths
                    </h5>
                    <ul className="list-disc list-inside text-slate-700 space-y-1">
                      {aiReport.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white p-4 rounded-xl border border-indigo-100 space-y-2">
                    <h5 className="font-bold text-rose-800 flex items-center gap-1.5">
                      <AlertCircle className="h-4 w-4 text-rose-600" /> Key Weaknesses & Risk Factors
                    </h5>
                    <ul className="list-disc list-inside text-slate-700 space-y-1">
                      {aiReport.weaknesses.map((w, idx) => (
                        <li key={idx}>{w}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Remediation 3-Step Action Plan */}
                <div className="bg-white p-4 rounded-xl border border-indigo-100 space-y-3">
                  <h5 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                    Recommended 3-Step Action Plan:
                  </h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {aiReport.recommendedActionPlan.map((action, i) => (
                      <div key={i} className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
                        <span className="font-bold text-indigo-600 block mb-1">Step {i+1}: {action.targetArea}</span>
                        <p className="text-slate-700 leading-normal">{action.step}</p>
                        <span className="text-[10px] font-medium text-slate-400 mt-2 block flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {action.timeframe}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-200 text-xs text-emerald-900">
                  <span className="font-bold">Trajectory Forecast:</span> {aiReport.predictedOutcome}
                </div>
              </div>
            )}

            {aiError && (
              <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl">
                {aiError}
              </div>
            )}

            {/* Skill Radar & Subject Marks Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Radar Chart */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Award className="h-4 w-4 text-indigo-600" /> Skill Competency Breakdown
                </h4>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={selectedStudent.competencies}>
                      <PolarGrid stroke="#cbd5e1" />
                      <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: '#475569' }} />
                      <PolarRadiusAxis domain={[0, 100]} tick={{ fontSize: 9 }} />
                      <Radar name="Competency Score" dataKey="score" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.4} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Term Trajectory Chart */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200">
                <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-600" /> Academic Term Trajectory (GPA)
                </h4>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedStudent.termHistory}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="term" tick={{ fontSize: 11 }} />
                      <YAxis domain={[0, 4.0]} tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="gpa" stroke="#10b981" strokeWidth={3} dot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Subject Marks Breakdown Table */}
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-indigo-600" /> Subject Mark Breakdown
                </h4>
                <span className="text-xs text-slate-500">Weight: Midterm (30%) + Assignment (20%) + Final (50%)</span>
              </div>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-600 font-semibold uppercase">
                    <th className="py-2.5 px-4">Subject</th>
                    <th className="py-2.5 px-3">Midterm</th>
                    <th className="py-2.5 px-3">Assignment</th>
                    <th className="py-2.5 px-3">Final Exam</th>
                    <th className="py-2.5 px-3">Total %</th>
                    <th className="py-2.5 px-3">Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {selectedStudent.subjects.map((sub, idx) => {
                    const total = calculateSubjectTotal(sub.midtermScore, sub.assignmentScore, sub.finalExamScore);
                    return (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="py-2.5 px-4 font-semibold text-slate-800">
                          {sub.subjectName} <span className="text-slate-400 font-normal">({sub.subjectCode})</span>
                        </td>
                        <td className="py-2.5 px-3 text-slate-700">{sub.midtermScore}%</td>
                        <td className="py-2.5 px-3 text-slate-700">{sub.assignmentScore}%</td>
                        <td className="py-2.5 px-3 text-slate-700">{sub.finalExamScore}%</td>
                        <td className="py-2.5 px-3 font-bold text-indigo-700">{total}%</td>
                        <td className="py-2.5 px-3">
                          <span className={`font-semibold ${sub.attendancePercentage >= 80 ? 'text-emerald-600' : 'text-rose-600'}`}>
                            {sub.attendancePercentage}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
