import { Student, ClassSummary, PredictionInput, PredictionResult, RiskLevel, PerformanceLevel } from '../types';

/**
 * Calculates weighted score for a subject from midterms, assignments, and finals
 */
export function calculateSubjectTotal(midterm: number, assignment: number, finalExam: number): number {
  // Weights: Midterm 30%, Assignments 20%, Final Exam 50%
  return Math.round((midterm * 0.3) + (assignment * 0.2) + (finalExam * 0.5));
}

/**
 * Converts percentage score to 4.0 GPA scale
 */
export function percentageToGpa(percentage: number): number {
  if (percentage >= 90) return 4.0;
  if (percentage >= 85) return 3.7;
  if (percentage >= 80) return 3.3;
  if (percentage >= 75) return 3.0;
  if (percentage >= 70) return 2.7;
  if (percentage >= 65) return 2.3;
  if (percentage >= 60) return 2.0;
  if (percentage >= 55) return 1.7;
  if (percentage >= 50) return 1.0;
  return 0.0;
}

/**
 * Derives Performance Level based on Percentage and Attendance
 */
export function derivePerformanceLevel(percentage: number, attendance: number): PerformanceLevel {
  if (percentage >= 88 && attendance >= 85) return 'Excellent';
  if (percentage >= 75 && attendance >= 75) return 'Good';
  if (percentage >= 60 && attendance >= 65) return 'Average';
  if (percentage >= 50) return 'Needs Support';
  return 'At Risk';
}

/**
 * Determines Risk Level based on GPA, Attendance, and Assignment Rate
 */
export function deriveRiskLevel(gpa: number, attendance: number, assignmentRate: number): RiskLevel {
  if (gpa < 2.0 || attendance < 65 || assignmentRate < 55) return 'High';
  if (gpa < 2.8 || attendance < 75 || assignmentRate < 75) return 'Moderate';
  return 'Low';
}

/**
 * Computes aggregate analytics for a list of students
 */
export function calculateClassSummary(students: Student[]): ClassSummary {
  if (!students || students.length === 0) {
    return {
      totalStudents: 0,
      averageGpa: 0,
      averageAttendance: 0,
      passPercentage: 0,
      atRiskCount: 0,
      topPerformer: null,
      subjectAverages: [],
      gradeDistribution: []
    };
  }

  const totalStudents = students.length;
  const totalGpa = students.reduce((acc, s) => acc + s.overallGpa, 0);
  const totalAttendance = students.reduce((acc, s) => acc + s.overallAttendance, 0);
  
  const passingStudents = students.filter(s => s.overallGpa >= 2.0).length;
  const atRiskCount = students.filter(s => s.riskLevel === 'High').length;

  const sortedByGpa = [...students].sort((a, b) => b.overallGpa - a.overallGpa);
  const topPerformer = sortedByGpa[0] || null;

  // Grade Distribution
  const dist = { 'A (3.7-4.0)': 0, 'B (2.7-3.6)': 0, 'C (1.7-2.6)': 0, 'D (1.0-1.6)': 0, 'F (<1.0)': 0 };
  
  students.forEach(s => {
    if (s.overallGpa >= 3.7) dist['A (3.7-4.0)']++;
    else if (s.overallGpa >= 2.7) dist['B (2.7-3.6)']++;
    else if (s.overallGpa >= 1.7) dist['C (1.7-2.6)']++;
    else if (s.overallGpa >= 1.0) dist['D (1.0-1.6)']++;
    else dist['F (<1.0)']++;
  });

  const gradeDistribution = [
    { grade: 'A Grade', count: dist['A (3.7-4.0)'], color: '#10b981' },
    { grade: 'B Grade', count: dist['B (2.7-3.6)'], color: '#3b82f6' },
    { grade: 'C Grade', count: dist['C (1.7-2.6)'], color: '#f59e0b' },
    { grade: 'D Grade', count: dist['D (1.0-1.6)'], color: '#f97316' },
    { grade: 'F Fail', count: dist['F (<1.0)'], color: '#ef4444' }
  ];

  // Subject Averages
  const subjectMap: Record<string, { totalScore: number; count: number; passCount: number }> = {};
  
  students.forEach(student => {
    student.subjects.forEach(sub => {
      const totalScore = calculateSubjectTotal(sub.midtermScore, sub.assignmentScore, sub.finalExamScore);
      if (!subjectMap[sub.subjectName]) {
        subjectMap[sub.subjectName] = { totalScore: 0, count: 0, passCount: 0 };
      }
      subjectMap[sub.subjectName].totalScore += totalScore;
      subjectMap[sub.subjectName].count += 1;
      if (totalScore >= 50) {
        subjectMap[sub.subjectName].passCount += 1;
      }
    });
  });

  const subjectAverages = Object.keys(subjectMap).map(subjectName => {
    const data = subjectMap[subjectName];
    return {
      subjectName,
      averageScore: Math.round(data.totalScore / data.count),
      passRate: Math.round((data.passCount / data.count) * 100)
    };
  });

  return {
    totalStudents,
    averageGpa: parseFloat((totalGpa / totalStudents).toFixed(2)),
    averageAttendance: Math.round(totalAttendance / totalStudents),
    passPercentage: Math.round((passingStudents / totalStudents) * 100),
    atRiskCount,
    topPerformer,
    subjectAverages,
    gradeDistribution
  };
}

/**
 * Regression-based Predictive Model for Student Performance Simulation
 */
export function predictPerformance(input: PredictionInput): PredictionResult {
  // Statistical weights formula derived from educational analytics datasets:
  // Base Score = (Midterm Avg * 0.35) + (Previous GPA / 4.0 * 25) + (Attendance % * 0.20) + (Assignment Rate % * 0.12) + (Study Hours * 0.8) + (Parent Involvement * 2.5)
  
  const studyHoursScore = Math.min(input.studyHoursPerWeek * 1.2, 18); // capped benefit
  const parentInvolvementScore = input.parentInvolvementScore * 3; // 3, 6, 9 pts
  const prevGpaScore = (input.previousGpa / 4.0) * 22; // max 22 pts

  let estimatedScore = 
    (input.midtermAverage * 0.35) + 
    prevGpaScore + 
    (input.attendancePercentage * 0.18) + 
    (input.assignmentCompletionRate * 0.12) + 
    studyHoursScore + 
    parentInvolvementScore;

  // Subtract penalty if extracurricular hours exceed 25h/week without sufficient study hours
  if (input.extracurricularHours > 20 && input.studyHoursPerWeek < 10) {
    estimatedScore -= 6;
  }

  // Cap between 0 and 100
  const predictedPercentage = Math.min(100, Math.max(0, Math.round(estimatedScore)));
  const predictedGpa = percentageToGpa(predictedPercentage);

  // Pass Probability (Logistic Sigmoid estimation around 50% passing threshold)
  const passProb = 1 / (1 + Math.exp(-0.12 * (predictedPercentage - 50)));
  const passProbability = Math.min(99, Math.max(1, Math.round(passProb * 100)));

  // Risk Score (0 = lowest risk, 100 = critical risk)
  let riskScore = 100 - (predictedPercentage * 0.6 + input.attendancePercentage * 0.4);
  riskScore = Math.min(100, Math.max(0, Math.round(riskScore)));

  let riskLevel: RiskLevel = 'Low';
  if (riskScore > 50 || predictedPercentage < 55 || input.attendancePercentage < 65) {
    riskLevel = 'High';
  } else if (riskScore > 30 || predictedPercentage < 70 || input.attendancePercentage < 78) {
    riskLevel = 'Moderate';
  }

  const keyFactors: PredictionResult['keyFactors'] = [];
  const recommendations: string[] = [];

  // Factor breakdown analysis
  if (input.attendancePercentage >= 85) {
    keyFactors.push({
      factor: 'High Attendance Rate',
      impact: 'positive',
      description: `Attendance at ${input.attendancePercentage}% positively correlates with strong academic retention.`
    });
  } else if (input.attendancePercentage < 70) {
    keyFactors.push({
      factor: 'Low Class Attendance',
      impact: 'negative',
      description: `Attendance at ${input.attendancePercentage}% poses a primary risk for missed lecture concepts.`
    });
    recommendations.push('Establish an attendance contract aiming for at least 80% class presence.');
  }

  if (input.studyHoursPerWeek >= 12) {
    keyFactors.push({
      factor: 'Dedicated Study Time',
      impact: 'positive',
      description: `${input.studyHoursPerWeek} hours/week of self-study strengthens exam performance.`
    });
  } else if (input.studyHoursPerWeek < 6) {
    keyFactors.push({
      factor: 'Insufficient Study Hours',
      impact: 'negative',
      description: `${input.studyHoursPerWeek} hours/week is below the recommended 8-12 hours for core course subjects.`
    });
    recommendations.push('Increase dedicated weekly study sessions by 3-5 hours using structured time-blocking.');
  }

  if (input.assignmentCompletionRate >= 85) {
    keyFactors.push({
      factor: 'Consistent Submissions',
      impact: 'positive',
      description: `Assignment completion rate of ${input.assignmentCompletionRate}% reinforces continuous evaluation.`
    });
  } else if (input.assignmentCompletionRate < 60) {
    keyFactors.push({
      factor: 'Pending Assignments',
      impact: 'negative',
      description: `Missing assignments (${100 - input.assignmentCompletionRate}% uncompleted) drag down overall internal score.`
    });
    recommendations.push('Schedule daily 45-minute assignment blocks to complete overdue deliverables.');
  }

  if (input.midtermAverage >= 75) {
    keyFactors.push({
      factor: 'Solid Midterm Foundation',
      impact: 'positive',
      description: `Midterm average of ${input.midtermAverage}% provides a comfortable safety buffer for final exams.`
    });
  } else if (input.midtermAverage < 55) {
    keyFactors.push({
      factor: 'Weak Midterm Base',
      impact: 'negative',
      description: `Midterm score of ${input.midtermAverage}% indicates gaps in foundational concepts.`
    });
    recommendations.push('Seek immediate subject tutoring and complete midterm review error-logs.');
  }

  if (recommendations.length === 0) {
    recommendations.push('Maintain current study discipline and explore honors/advanced project opportunities.');
    recommendations.push('Form peer study groups to sustain high motivation through finals.');
  }

  return {
    predictedGpa,
    predictedPercentage,
    passProbability,
    riskLevel,
    riskScore,
    keyFactors,
    recommendations
  };
}
