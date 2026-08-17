import { Student } from '../types';

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-101',
    rollNumber: '2024-CS-001',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@univ.edu',
    classBatch: 'CS-101',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    overallGpa: 3.85,
    overallPercentage: 91,
    overallAttendance: 94,
    performanceLevel: 'Excellent',
    riskLevel: 'Low',
    studyHoursPerWeek: 16,
    assignmentCompletionRate: 98,
    parentInvolvement: 'High',
    extracurricularHours: 6,
    teacherNotes: 'Exceptional analytical skills. Performs consistently in algorithmic challenges and peer mentoring.',
    subjects: [
      { subjectCode: 'CS101', subjectName: 'Data Structures & Algorithms', midtermScore: 92, assignmentScore: 95, finalExamScore: 90, attendancePercentage: 96, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 88, assignmentScore: 94, finalExamScore: 92, attendancePercentage: 92, credits: 3 },
      { subjectCode: 'MATH101', subjectName: 'Discrete Mathematics', midtermScore: 95, assignmentScore: 98, finalExamScore: 94, attendancePercentage: 98, credits: 4 },
      { subjectCode: 'PHY101', subjectName: 'Applied Physics & Electronics', midtermScore: 86, assignmentScore: 90, finalExamScore: 88, attendancePercentage: 90, credits: 3 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 90, assignmentScore: 92, finalExamScore: 92, attendancePercentage: 94, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 95, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 90, fullMark: 100 },
      { skill: 'Lab Practical', score: 92, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 94, fullMark: 100 },
      { skill: 'Homework Consistency', score: 98, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 3.75, attendance: 92 },
      { term: 'Mid-Term', gpa: 3.82, attendance: 95 },
      { term: 'Term 2', gpa: 3.88, attendance: 94 },
      { term: 'Final (Est.)', gpa: 3.85, attendance: 94 }
    ]
  },
  {
    id: 'std-102',
    rollNumber: '2024-CS-002',
    name: 'Sophia Chen',
    email: 'sophia.chen@univ.edu',
    classBatch: 'CS-101',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    overallGpa: 3.72,
    overallPercentage: 87,
    overallAttendance: 91,
    performanceLevel: 'Excellent',
    riskLevel: 'Low',
    studyHoursPerWeek: 14,
    assignmentCompletionRate: 92,
    parentInvolvement: 'High',
    extracurricularHours: 8,
    teacherNotes: 'Strong creative problem solver with excellent project work in databases and web labs.',
    subjects: [
      { subjectCode: 'CS101', subjectName: 'Data Structures & Algorithms', midtermScore: 85, assignmentScore: 90, finalExamScore: 88, attendancePercentage: 90, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 92, assignmentScore: 95, finalExamScore: 94, attendancePercentage: 94, credits: 3 },
      { subjectCode: 'MATH101', subjectName: 'Discrete Mathematics', midtermScore: 82, assignmentScore: 88, finalExamScore: 84, attendancePercentage: 88, credits: 4 },
      { subjectCode: 'PHY101', subjectName: 'Applied Physics & Electronics', midtermScore: 84, assignmentScore: 86, finalExamScore: 85, attendancePercentage: 92, credits: 3 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 94, assignmentScore: 96, finalExamScore: 95, attendancePercentage: 92, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 88, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 85, fullMark: 100 },
      { skill: 'Lab Practical', score: 96, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 91, fullMark: 100 },
      { skill: 'Homework Consistency', score: 92, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 3.65, attendance: 90 },
      { term: 'Mid-Term', gpa: 3.70, attendance: 92 },
      { term: 'Term 2', gpa: 3.75, attendance: 91 },
      { term: 'Final (Est.)', gpa: 3.72, attendance: 91 }
    ]
  },
  {
    id: 'std-103',
    rollNumber: '2024-CS-003',
    name: 'Marcus Vance',
    email: 'marcus.vance@univ.edu',
    classBatch: 'CS-101',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    overallGpa: 2.30,
    overallPercentage: 63,
    overallAttendance: 68,
    performanceLevel: 'Needs Support',
    riskLevel: 'High',
    studyHoursPerWeek: 5,
    assignmentCompletionRate: 58,
    parentInvolvement: 'Low',
    extracurricularHours: 18,
    teacherNotes: 'Struggling with attendance in morning math classes. Showed interest in programming practicals when attending.',
    subjects: [
      { subjectCode: 'CS101', subjectName: 'Data Structures & Algorithms', midtermScore: 65, assignmentScore: 70, finalExamScore: 68, attendancePercentage: 72, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 68, assignmentScore: 60, finalExamScore: 62, attendancePercentage: 70, credits: 3 },
      { subjectCode: 'MATH101', subjectName: 'Discrete Mathematics', midtermScore: 48, assignmentScore: 50, finalExamScore: 52, attendancePercentage: 58, credits: 4 },
      { subjectCode: 'PHY101', subjectName: 'Applied Physics & Electronics', midtermScore: 58, assignmentScore: 60, finalExamScore: 56, attendancePercentage: 66, credits: 3 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 72, assignmentScore: 75, finalExamScore: 70, attendancePercentage: 75, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 65, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 52, fullMark: 100 },
      { skill: 'Lab Practical', score: 70, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 68, fullMark: 100 },
      { skill: 'Homework Consistency', score: 58, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 2.80, attendance: 78 },
      { term: 'Mid-Term', gpa: 2.50, attendance: 72 },
      { term: 'Term 2', gpa: 2.20, attendance: 65 },
      { term: 'Final (Est.)', gpa: 2.30, attendance: 68 }
    ]
  },
  {
    id: 'std-104',
    rollNumber: '2024-DS-001',
    name: 'Elena Rostova',
    email: 'elena.rostova@univ.edu',
    classBatch: 'DS-201',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    overallGpa: 3.52,
    overallPercentage: 83,
    overallAttendance: 88,
    performanceLevel: 'Good',
    riskLevel: 'Low',
    studyHoursPerWeek: 12,
    assignmentCompletionRate: 90,
    parentInvolvement: 'Medium',
    extracurricularHours: 10,
    teacherNotes: 'Good understanding of statistics and Python data analysis. Active in group projects.',
    subjects: [
      { subjectCode: 'DS201', subjectName: 'Data Analytics & Statistics', midtermScore: 88, assignmentScore: 92, finalExamScore: 86, attendancePercentage: 90, credits: 4 },
      { subjectCode: 'DS202', subjectName: 'Machine Learning Foundations', midtermScore: 82, assignmentScore: 85, finalExamScore: 84, attendancePercentage: 88, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 80, assignmentScore: 88, finalExamScore: 82, attendancePercentage: 86, credits: 3 },
      { subjectCode: 'MATH201', subjectName: 'Linear Algebra & Calculus', midtermScore: 78, assignmentScore: 82, finalExamScore: 80, attendancePercentage: 85, credits: 4 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 88, assignmentScore: 90, finalExamScore: 89, attendancePercentage: 92, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 84, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 82, fullMark: 100 },
      { skill: 'Lab Practical', score: 88, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 88, fullMark: 100 },
      { skill: 'Homework Consistency', score: 90, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 3.40, attendance: 85 },
      { term: 'Mid-Term', gpa: 3.50, attendance: 88 },
      { term: 'Term 2', gpa: 3.55, attendance: 89 },
      { term: 'Final (Est.)', gpa: 3.52, attendance: 88 }
    ]
  },
  {
    id: 'std-105',
    rollNumber: '2024-DS-002',
    name: 'Devon Wright',
    email: 'devon.wright@univ.edu',
    classBatch: 'DS-201',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    overallGpa: 1.80,
    overallPercentage: 54,
    overallAttendance: 61,
    performanceLevel: 'At Risk',
    riskLevel: 'High',
    studyHoursPerWeek: 4,
    assignmentCompletionRate: 48,
    parentInvolvement: 'Low',
    extracurricularHours: 22,
    teacherNotes: 'High risk of failure in Linear Algebra and ML Foundations due to low attendance and late assignment submissions.',
    subjects: [
      { subjectCode: 'DS201', subjectName: 'Data Analytics & Statistics', midtermScore: 55, assignmentScore: 50, finalExamScore: 52, attendancePercentage: 64, credits: 4 },
      { subjectCode: 'DS202', subjectName: 'Machine Learning Foundations', midtermScore: 48, assignmentScore: 45, finalExamScore: 46, attendancePercentage: 58, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 62, assignmentScore: 58, finalExamScore: 60, attendancePercentage: 66, credits: 3 },
      { subjectCode: 'MATH201', subjectName: 'Linear Algebra & Calculus', midtermScore: 42, assignmentScore: 40, finalExamScore: 45, attendancePercentage: 55, credits: 4 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 65, assignmentScore: 70, finalExamScore: 68, attendancePercentage: 70, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 55, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 45, fullMark: 100 },
      { skill: 'Lab Practical', score: 60, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 61, fullMark: 100 },
      { skill: 'Homework Consistency', score: 48, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 2.10, attendance: 70 },
      { term: 'Mid-Term', gpa: 1.95, attendance: 65 },
      { term: 'Term 2', gpa: 1.75, attendance: 58 },
      { term: 'Final (Est.)', gpa: 1.80, attendance: 61 }
    ]
  },
  {
    id: 'std-106',
    rollNumber: '2024-AI-001',
    name: 'Priya Nambiar',
    email: 'priya.nambiar@univ.edu',
    classBatch: 'AI-301',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    overallGpa: 3.92,
    overallPercentage: 94,
    overallAttendance: 96,
    performanceLevel: 'Excellent',
    riskLevel: 'Low',
    studyHoursPerWeek: 18,
    assignmentCompletionRate: 100,
    parentInvolvement: 'High',
    extracurricularHours: 5,
    teacherNotes: 'Top ranker in Deep Learning and Neural Networks. Published a research poster on computer vision.',
    subjects: [
      { subjectCode: 'AI301', subjectName: 'Deep Learning & Neural Nets', midtermScore: 96, assignmentScore: 100, finalExamScore: 95, attendancePercentage: 98, credits: 4 },
      { subjectCode: 'AI302', subjectName: 'Natural Language Processing', midtermScore: 92, assignmentScore: 98, finalExamScore: 94, attendancePercentage: 95, credits: 4 },
      { subjectCode: 'DS201', subjectName: 'Data Analytics & Statistics', midtermScore: 95, assignmentScore: 98, finalExamScore: 96, attendancePercentage: 96, credits: 4 },
      { subjectCode: 'MATH201', subjectName: 'Linear Algebra & Calculus', midtermScore: 90, assignmentScore: 95, finalExamScore: 92, attendancePercentage: 94, credits: 4 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 92, assignmentScore: 95, finalExamScore: 93, attendancePercentage: 96, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 98, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 94, fullMark: 100 },
      { skill: 'Lab Practical', score: 96, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 96, fullMark: 100 },
      { skill: 'Homework Consistency', score: 100, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 3.88, attendance: 95 },
      { term: 'Mid-Term', gpa: 3.90, attendance: 96 },
      { term: 'Term 2', gpa: 3.94, attendance: 97 },
      { term: 'Final (Est.)', gpa: 3.92, attendance: 96 }
    ]
  },
  {
    id: 'std-107',
    rollNumber: '2024-AI-002',
    name: 'Kaito Tanaka',
    email: 'kaito.tanaka@univ.edu',
    classBatch: 'AI-301',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    overallGpa: 3.10,
    overallPercentage: 76,
    overallAttendance: 82,
    performanceLevel: 'Good',
    riskLevel: 'Moderate',
    studyHoursPerWeek: 9,
    assignmentCompletionRate: 80,
    parentInvolvement: 'Medium',
    extracurricularHours: 12,
    teacherNotes: 'Consistent practical skills. Needs to boost revision for theoretical exams in NLP.',
    subjects: [
      { subjectCode: 'AI301', subjectName: 'Deep Learning & Neural Nets', midtermScore: 78, assignmentScore: 85, finalExamScore: 76, attendancePercentage: 84, credits: 4 },
      { subjectCode: 'AI302', subjectName: 'Natural Language Processing', midtermScore: 70, assignmentScore: 78, finalExamScore: 72, attendancePercentage: 80, credits: 4 },
      { subjectCode: 'DS201', subjectName: 'Data Analytics & Statistics', midtermScore: 82, assignmentScore: 84, finalExamScore: 80, attendancePercentage: 85, credits: 4 },
      { subjectCode: 'MATH201', subjectName: 'Linear Algebra & Calculus', midtermScore: 72, assignmentScore: 76, finalExamScore: 74, attendancePercentage: 80, credits: 4 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 80, assignmentScore: 82, finalExamScore: 81, attendancePercentage: 85, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 78, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 72, fullMark: 100 },
      { skill: 'Lab Practical', score: 82, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 82, fullMark: 100 },
      { skill: 'Homework Consistency', score: 80, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 3.00, attendance: 80 },
      { term: 'Mid-Term', gpa: 3.10, attendance: 82 },
      { term: 'Term 2', gpa: 3.15, attendance: 83 },
      { term: 'Final (Est.)', gpa: 3.10, attendance: 82 }
    ]
  },
  {
    id: 'std-108',
    rollNumber: '2024-CS-004',
    name: 'Chloe Taylor',
    email: 'chloe.taylor@univ.edu',
    classBatch: 'CS-101',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    overallGpa: 2.90,
    overallPercentage: 72,
    overallAttendance: 79,
    performanceLevel: 'Average',
    riskLevel: 'Moderate',
    studyHoursPerWeek: 8,
    assignmentCompletionRate: 75,
    parentInvolvement: 'Medium',
    extracurricularHours: 14,
    teacherNotes: 'Good potential. Needs structured study timetable ahead of final exams.',
    subjects: [
      { subjectCode: 'CS101', subjectName: 'Data Structures & Algorithms', midtermScore: 72, assignmentScore: 78, finalExamScore: 70, attendancePercentage: 80, credits: 4 },
      { subjectCode: 'CS102', subjectName: 'Database Management Systems', midtermScore: 75, assignmentScore: 80, finalExamScore: 74, attendancePercentage: 82, credits: 3 },
      { subjectCode: 'MATH101', subjectName: 'Discrete Mathematics', midtermScore: 65, assignmentScore: 68, finalExamScore: 66, attendancePercentage: 75, credits: 4 },
      { subjectCode: 'PHY101', subjectName: 'Applied Physics & Electronics', midtermScore: 70, assignmentScore: 72, finalExamScore: 71, attendancePercentage: 78, credits: 3 },
      { subjectCode: 'ENG101', subjectName: 'Technical Communication', midtermScore: 82, assignmentScore: 85, finalExamScore: 84, attendancePercentage: 82, credits: 2 }
    ],
    competencies: [
      { skill: 'Problem Solving', score: 72, fullMark: 100 },
      { skill: 'Theoretical Knowledge', score: 68, fullMark: 100 },
      { skill: 'Lab Practical', score: 76, fullMark: 100 },
      { skill: 'Attendance & Punctuality', score: 79, fullMark: 100 },
      { skill: 'Homework Consistency', score: 75, fullMark: 100 }
    ],
    termHistory: [
      { term: 'Term 1', gpa: 2.80, attendance: 78 },
      { term: 'Mid-Term', gpa: 2.85, attendance: 79 },
      { term: 'Term 2', gpa: 2.95, attendance: 80 },
      { term: 'Final (Est.)', gpa: 2.90, attendance: 79 }
    ]
  }
];
