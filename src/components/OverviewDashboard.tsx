import React from 'react';
import { 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  AlertTriangle, 
  Award, 
  TrendingUp, 
  ChevronRight,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { Student, ClassSummary } from '../types';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell, 
  PieChart, 
  Pie, 
  LineChart, 
  Line, 
  Legend 
} from 'recharts';

interface OverviewDashboardProps {
  summary: ClassSummary;
  students: Student[];
  onSelectStudent: (student: Student) => void;
  onNavigateToPredictor: () => void;
  onNavigateToAiAdvisor: () => void;
}

export const OverviewDashboard: React.FC<OverviewDashboardProps> = ({
  summary,
  students,
  onSelectStudent,
  onNavigateToPredictor,
  onNavigateToAiAdvisor
}) => {
  const atRiskStudents = students.filter(s => s.riskLevel === 'High');

  // Prepare scatter/line data for attendance vs score correlation
  const correlationData = students.map(s => ({
    name: s.name,
    attendance: s.overallAttendance,
    percentage: s.overallPercentage,
    gpa: s.overallGpa,
    risk: s.riskLevel
  })).sort((a, b) => a.attendance - b.attendance);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 border border-slate-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 text-xs font-semibold tracking-wider uppercase mb-1">
              <TrendingUp className="h-4 w-4" />
              <span>Real-time Academic Analytics</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Class Performance Diagnostics</h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Monitoring <span className="text-indigo-300 font-semibold">{summary.totalStudents} students</span>. Average GPA is <span className="text-emerald-400 font-semibold">{summary.averageGpa} / 4.0</span> with <span className="text-amber-300 font-semibold">{summary.atRiskCount} at-risk cases</span> requiring targeted intervention.
            </p>
          </div>
          <div className="flex items-center space-x-3 shrink-0">
            <button
              onClick={onNavigateToPredictor}
              className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <Sparkles className="h-4 w-4" />
              <span>Run Predictor Model</span>
            </button>
            <button
              onClick={onNavigateToAiAdvisor}
              className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-indigo-600/20 transition-all cursor-pointer"
            >
              <span>AI Advisor Report</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Students */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Enrolled Students</span>
            <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
              <Users className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl font-extrabold text-slate-900">{summary.totalStudents}</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <span className="text-emerald-600 font-semibold">100%</span> active profiles
            </p>
          </div>
        </div>

        {/* Class Avg GPA */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Class Avg GPA</span>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl font-extrabold text-slate-900">{summary.averageGpa} <span className="text-sm font-normal text-slate-400">/ 4.0</span></p>
            <p className="text-xs text-slate-500 mt-1">
              Pass Rate: <span className="text-emerald-600 font-semibold">{summary.passPercentage}%</span>
            </p>
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Attendance</span>
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl">
              <CalendarCheck className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl font-extrabold text-slate-900">{summary.averageAttendance}%</p>
            <p className="text-xs text-slate-500 mt-1">
              Target threshold: <span className="font-semibold text-slate-700">75%</span>
            </p>
          </div>
        </div>

        {/* At Risk Count */}
        <div className={`rounded-2xl p-5 border shadow-sm transition-all ${
          summary.atRiskCount > 0 ? 'bg-amber-50/60 border-amber-200' : 'bg-white border-slate-200/80'
        }`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-800 uppercase tracking-wider">At-Risk Cases</span>
            <div className="p-2.5 bg-amber-100 text-amber-700 rounded-xl">
              <AlertTriangle className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-3xl font-extrabold text-amber-900">{summary.atRiskCount}</p>
            <p className="text-xs text-amber-700 mt-1 font-medium">
              Requires academic counseling
            </p>
          </div>
        </div>

        {/* Top Performer */}
        <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:shadow-md transition-all">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Top Performer</span>
            <div className="p-2.5 bg-purple-50 text-purple-600 rounded-xl">
              <Award className="h-5 w-5" />
            </div>
          </div>
          <div className="mt-3">
            <p className="text-base font-bold text-slate-900 truncate">{summary.topPerformer?.name || 'N/A'}</p>
            <p className="text-xs text-slate-500 mt-1">
              GPA: <span className="font-semibold text-emerald-600">{summary.topPerformer?.overallGpa}</span> ({summary.topPerformer?.overallPercentage}%)
            </p>
          </div>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Subject Comparative Scores */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Subject Average Performance</h3>
              <p className="text-xs text-slate-500">Average test scores (%) across key curriculum modules</p>
            </div>
            <span className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
              Score %
            </span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={summary.subjectAverages} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="subjectName" 
                  tick={{ fontSize: 11, fill: '#64748b' }} 
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                  formatter={(value: any) => [`${value}%`, 'Avg Score']}
                />
                <Bar dataKey="averageScore" radius={[6, 6, 0, 0]}>
                  {summary.subjectAverages.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.averageScore >= 80 ? '#10b981' : entry.averageScore >= 65 ? '#6366f1' : '#f59e0b'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Grade Distribution Donut/Bar Chart */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">Grade Tier Distribution</h3>
              <p className="text-xs text-slate-500">Distribution of GPA bands across current roster</p>
            </div>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
              5 Bands
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-4">
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={summary.gradeDistribution}
                    dataKey="count"
                    nameKey="grade"
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                  >
                    {summary.gradeDistribution.map((entry, index) => (
                      <Cell key={`pie-cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 pr-2">
              {summary.gradeDistribution.map((item) => (
                <div key={item.grade} className="flex items-center justify-between text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-medium text-slate-700">{item.grade}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900">{item.count}</span>
                    <span className="text-slate-400">({Math.round((item.count / (summary.totalStudents || 1)) * 100)}%)</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Attendance vs Marks Correlation Chart */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">Attendance vs Performance Correlation</h3>
            <p className="text-xs text-slate-500">Demonstrates the impact of lecture attendance (%) on overall grade percentage (%)</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-medium text-slate-600">
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-indigo-600"></span> Grade %</span>
            <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Attendance %</span>
          </div>
        </div>

        <div className="h-64 w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={correlationData} margin={{ top: 10, right: 30, left: -20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderRadius: '8px', color: '#fff', fontSize: '12px' }}
                formatter={(val: any, name: string) => [`${val}%`, name === 'percentage' ? 'Grade Score' : 'Attendance']}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="percentage" name="Overall Grade %" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="#10b981" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* At-Risk Warning Callout Section */}
      {atRiskStudents.length > 0 && (
        <div className="bg-gradient-to-br from-amber-500/10 via-amber-50 to-white rounded-2xl p-6 border border-amber-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-amber-100 text-amber-800 rounded-xl">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-amber-950">At-Risk Student Interventions Needed</h3>
                <p className="text-xs text-amber-800">
                  {atRiskStudents.length} student(s) currently fall below academic safety thresholds (GPA &lt; 2.5 or Attendance &lt; 70%).
                </p>
              </div>
            </div>
            <span className="text-xs font-bold px-3 py-1 bg-amber-200 text-amber-900 rounded-full uppercase tracking-wider">
              Priority Review
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
            {atRiskStudents.map((s) => (
              <div 
                key={s.id}
                onClick={() => onSelectStudent(s)}
                className="bg-white rounded-xl p-4 border border-amber-200 hover:border-amber-400 hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center space-x-3">
                  <img src={s.avatar} alt={s.name} className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{s.name}</h4>
                    <p className="text-xs text-slate-500">{s.rollNumber} • {s.classBatch}</p>
                    <div className="flex items-center space-x-2 mt-1 text-xs">
                      <span className="font-semibold text-rose-600">GPA: {s.overallGpa}</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-600">Att: {s.overallAttendance}%</span>
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
