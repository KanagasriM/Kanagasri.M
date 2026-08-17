export type PerformanceLevel = 'Excellent' | 'Good' | 'Average' | 'Needs Support' | 'At Risk';

export type RiskLevel = 'Low' | 'Moderate' | 'High';

export interface SubjectMark {
  subjectCode: string;
  subjectName: string;
  midtermScore: number; // 0-100
  assignmentScore: number; // 0-100
  finalExamScore: number; // 0-100
  attendancePercentage: number; // 0-100
  credits: number;
}

export interface SkillCompetency {
  skill: string;
  score: number; // 0-100
  fullMark: number;
}

export interface TermProgress {
  term: string;
  gpa: number;
  attendance: number;
}

export interface Student {
  id: string;
  rollNumber: string;
  name: string;
  email: string;
  classBatch: string; // e.g. 'CS-101', 'DS-201', 'AI-301'
  avatar: string;
  overallGpa: number; // 0.0 - 4.0
  overallPercentage: number; // 0 - 100
  overallAttendance: number; // 0 - 100
  performanceLevel: PerformanceLevel;
  riskLevel: RiskLevel;
  studyHoursPerWeek: number;
  assignmentCompletionRate: number; // 0 - 100
  parentInvolvement: 'High' | 'Medium' | 'Low';
  extracurricularHours: number;
  subjects: SubjectMark[];
  competencies: SkillCompetency[];
  termHistory: TermProgress[];
  teacherNotes?: string;
}

export interface PredictionInput {
  studyHoursPerWeek: number;
  attendancePercentage: number;
  previousGpa: number;
  assignmentCompletionRate: number;
  parentInvolvementScore: number; // 1 (Low), 2 (Medium), 3 (High)
  extracurricularHours: number;
  midtermAverage: number;
}

export interface PredictionResult {
  predictedGpa: number;
  predictedPercentage: number;
  passProbability: number; // 0-100
  riskLevel: RiskLevel;
  riskScore: number; // 0-100
  keyFactors: {
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    description: string;
  }[];
  recommendations: string[];
}

export interface ClassSummary {
  totalStudents: number;
  averageGpa: number;
  averageAttendance: number;
  passPercentage: number;
  atRiskCount: number;
  topPerformer: Student | null;
  subjectAverages: {
    subjectName: string;
    averageScore: number;
    passRate: number;
  }[];
  gradeDistribution: {
    grade: string;
    count: number;
    color: string;
  }[];
}

export interface AIReportResponse {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  riskFactors: string[];
  recommendedActionPlan: {
    step: string;
    targetArea: string;
    timeframe: string;
  }[];
  predictedOutcome: string;
}
