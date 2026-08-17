import React, { useState } from 'react';
import { 
  FileSpreadsheet, 
  Plus, 
  Download, 
  RotateCcw, 
  Trash2, 
  Edit, 
  X, 
  Check, 
  Upload 
} from 'lucide-react';
import { Student, SubjectMark } from '../types';
import { derivePerformanceLevel, deriveRiskLevel, calculateSubjectTotal, percentageToGpa } from '../utils/analysisEngine';

interface DataManagementProps {
  students: Student[];
  onAddStudent: (student: Student) => void;
  onUpdateStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  onResetData: () => void;
  batches: string[];
}

export const DataManagement: React.FC<DataManagementProps> = ({
  students,
  onAddStudent,
  onUpdateStudent,
  onDeleteStudent,
  onResetData,
  batches
}) => {
  const [isAddOpen, setIsAddOpen] = useState<boolean>(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Form State
  const [name, setName] = useState<string>('');
  const [rollNumber, setRollNumber] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [classBatch, setClassBatch] = useState<string>('CS-101');
  const [studyHours, setStudyHours] = useState<number>(10);
  const [attendance, setAttendance] = useState<number>(85);
  const [assignmentRate, setAssignmentRate] = useState<number>(90);

  // Subject Scores for new student
  const [mathScore, setMathScore] = useState<number>(80);
  const [csScore, setCsScore] = useState<number>(85);
  const [dbScore, setDbScore] = useState<number>(75);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !rollNumber) return;

    const subjects: SubjectMark[] = [
      { subjectCode: 'CS101', subjectName: 'Data Structures & Algorithms', midtermScore: csScore, assignmentScore: assignmentRate, finalExamScore: csScore, attendancePercentage: attendance, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: dbScore, assignmentScore: assignmentRate, finalExamScore: dbScore, attendancePercentage: attendance, credits: 3 },
      { subjectCode: 'MATH101', subjectName: 'Discrete Mathematics', midtermScore: mathScore, assignmentScore: assignmentRate, finalExamScore: mathScore, attendancePercentage: attendance, credits: 4 }
    ];

    const totalPct = Math.round((csScore + dbScore + mathScore) / 3);
    const gpa = percentageToGpa(totalPct);
    const perfLevel = derivePerformanceLevel(totalPct, attendance);
    const riskLevel = deriveRiskLevel(gpa, attendance, assignmentRate);

    const newStudent: Student = {
      id: `std-${Date.now()}`,
      rollNumber,
      name,
      email: email || `${name.toLowerCase().replace(/\s+/g, '.')}@univ.edu`,
      classBatch,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      overallGpa: gpa,
      overallPercentage: totalPct,
      overallAttendance: attendance,
      performanceLevel: perfLevel,
      riskLevel: riskLevel,
      studyHoursPerWeek: studyHours,
      assignmentCompletionRate: assignmentRate,
      parentInvolvement: 'Medium',
      extracurricularHours: 6,
      subjects,
      competencies: [
        { skill: 'Problem Solving', score: csScore, fullMark: 100 },
        { skill: 'Theoretical Knowledge', score: mathScore, fullMark: 100 },
        { skill: 'Lab Practical', score: dbScore, fullMark: 100 },
        { skill: 'Attendance & Punctuality', score: attendance, fullMark: 100 },
        { skill: 'Homework Consistency', score: assignmentRate, fullMark: 100 }
      ],
      termHistory: [
        { term: 'Term 1', gpa: Math.max(1.0, gpa - 0.2), attendance: attendance - 2 },
        { term: 'Mid-Term', gpa: gpa, attendance: attendance },
        { term: 'Final (Est.)', gpa: gpa, attendance: attendance }
      ]
    };

    onAddStudent(newStudent);
    setIsAddOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setName('');
    setRollNumber('');
    setEmail('');
    setStudyHours(10);
    setAttendance(85);
    setAssignmentRate(90);
  };

  // Export Roster to CSV
  const exportToCSV = () => {
    const headers = ['Roll Number', 'Name', 'Email', 'Batch', 'Overall GPA', 'Overall %', 'Attendance %', 'Risk Level', 'Study Hours/wk'];
    const rows = students.map(s => [
      `"${s.rollNumber}"`,
      `"${s.name}"`,
      `"${s.email}"`,
      `"${s.classBatch}"`,
      s.overallGpa,
      s.overallPercentage,
      s.overallAttendance,
      `"${s.riskLevel}"`,
      s.studyHoursPerWeek
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `student_performance_dataset_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <FileSpreadsheet className="h-6 w-6 text-indigo-600" /> Dataset & Student Roster Operations
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Add custom student records, export dataset to CSV, or restore default mock performance benchmarks.
          </p>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={() => setIsAddOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add Student</span>
          </button>

          <button
            onClick={exportToCSV}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-sm transition-all cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={onResetData}
            className="flex items-center space-x-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset Dataset</span>
          </button>
        </div>
      </div>

      {/* Roster Management Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 font-bold text-slate-900 text-sm">
          Active Student Records ({students.length})
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-500 uppercase font-semibold">
                <th className="py-3 px-6">Roll & Name</th>
                <th className="py-3 px-4">Batch</th>
                <th className="py-3 px-4">GPA</th>
                <th className="py-3 px-4">Attendance</th>
                <th className="py-3 px-4">Risk Level</th>
                <th className="py-3 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50">
                  <td className="py-3 px-6 font-bold text-slate-900">
                    {s.name} <span className="text-slate-400 font-normal">({s.rollNumber})</span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">{s.classBatch}</td>
                  <td className="py-3 px-4 font-extrabold text-indigo-700">{s.overallGpa}</td>
                  <td className="py-3 px-4 text-slate-700">{s.overallAttendance}%</td>
                  <td className="py-3 px-4 font-semibold">
                    <span className={`px-2 py-0.5 rounded-full ${
                      s.riskLevel === 'High' ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {s.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-right space-x-2">
                    <button
                      onClick={() => onDeleteStudent(s.id)}
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                      title="Delete Record"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Student Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 border border-slate-200 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">Add New Student Profile</h3>
              <button onClick={() => setIsAddOpen(false)} className="p-1.5 text-slate-400 hover:text-slate-700">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">Roll Number</label>
                  <input
                    type="text"
                    required
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    placeholder="e.g. 2024-CS-009"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">Class Batch</label>
                  <select
                    value={classBatch}
                    onChange={(e) => setClassBatch(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <option value="CS-101">CS-101</option>
                    <option value="DS-201">DS-201</option>
                    <option value="AI-301">AI-301</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">Attendance (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={attendance}
                    onChange={(e) => setAttendance(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">Math Score (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={mathScore}
                    onChange={(e) => setMathScore(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">CS Score (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={csScore}
                    onChange={(e) => setCsScore(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 mb-1 block">DBMS Score (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={dbScore}
                    onChange={(e) => setDbScore(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-xl font-semibold cursor-pointer"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
