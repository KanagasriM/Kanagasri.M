import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Sliders, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  TrendingUp, 
  HelpCircle, 
  Clock, 
  BookOpen, 
  Award,
  Zap
} from 'lucide-react';
import { PredictionInput, PredictionResult } from '../types';
import { predictPerformance } from '../utils/analysisEngine';

export const PerformancePredictor: React.FC = () => {
  const [input, setInput] = useState<PredictionInput>({
    studyHoursPerWeek: 10,
    attendancePercentage: 80,
    previousGpa: 3.1,
    midtermAverage: 75,
    assignmentCompletionRate: 85,
    parentInvolvementScore: 2, // Medium
    extracurricularHours: 8
  });

  // Calculate real-time prediction
  const result: PredictionResult = predictPerformance(input);

  // Preset Scenario Handlers
  const applyPreset = (preset: 'high' | 'borderline' | 'low_attendance' | 'overcommitted') => {
    switch (preset) {
      case 'high':
        setInput({
          studyHoursPerWeek: 18,
          attendancePercentage: 95,
          previousGpa: 3.9,
          midtermAverage: 92,
          assignmentCompletionRate: 98,
          parentInvolvementScore: 3,
          extracurricularHours: 6
        });
        break;
      case 'borderline':
        setInput({
          studyHoursPerWeek: 6,
          attendancePercentage: 68,
          previousGpa: 2.2,
          midtermAverage: 54,
          assignmentCompletionRate: 60,
          parentInvolvementScore: 1,
          extracurricularHours: 12
        });
        break;
      case 'low_attendance':
        setInput({
          studyHoursPerWeek: 12,
          attendancePercentage: 50,
          previousGpa: 3.2,
          midtermAverage: 78,
          assignmentCompletionRate: 80,
          parentInvolvementScore: 2,
          extracurricularHours: 10
        });
        break;
      case 'overcommitted':
        setInput({
          studyHoursPerWeek: 4,
          attendancePercentage: 75,
          previousGpa: 2.8,
          midtermAverage: 65,
          assignmentCompletionRate: 62,
          parentInvolvementScore: 2,
          extracurricularHours: 24
        });
        break;
    }
  };

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 p-6 rounded-2xl border border-slate-800 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <BrainCircuit className="h-4 w-4 text-emerald-400" />
              <span>Regression & Analytics Engine</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Student Performance Simulator & Predictor</h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Adjust behavioral, attendance, and continuous assessment parameters to simulate expected final GPA, pass probability, and risk factors.
            </p>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Presets:</span>
            <button
              onClick={() => applyPreset('high')}
              className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              High Performer
            </button>
            <button
              onClick={() => applyPreset('borderline')}
              className="px-2.5 py-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Borderline Case
            </button>
            <button
              onClick={() => applyPreset('low_attendance')}
              className="px-2.5 py-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Low Attendance
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Inputs vs Real-time Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Parameter Control Panel (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="h-5 w-5 text-indigo-600" /> Simulation Input Parameters
            </h3>
            <span className="text-xs text-slate-500 font-medium">Real-Time Recalculation</span>
          </div>

          {/* Slider 1: Study Hours */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800 flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-indigo-600" /> Weekly Self-Study Hours
              </label>
              <span className="font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md text-sm">
                {input.studyHoursPerWeek} hrs / week
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={input.studyHoursPerWeek}
              onChange={(e) => setInput({ ...input, studyHoursPerWeek: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>0 hrs (Negligible)</span>
              <span>15 hrs (Recommended)</span>
              <span>30 hrs (Intense)</span>
            </div>
          </div>

          {/* Slider 2: Attendance Percentage */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800 flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" /> Attendance Percentage (%)
              </label>
              <span className={`font-extrabold px-2.5 py-0.5 rounded-md text-sm ${
                input.attendancePercentage >= 80 ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}>
                {input.attendancePercentage}%
              </span>
            </div>
            <input
              type="range"
              min="30"
              max="100"
              value={input.attendancePercentage}
              onChange={(e) => setInput({ ...input, attendancePercentage: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-[11px] text-slate-400">
              <span>30% (Severe Risk)</span>
              <span>75% (Pass Line)</span>
              <span>100% (Perfect)</span>
            </div>
          </div>

          {/* Slider 3: Midterm Score Average */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800 flex items-center gap-1.5">
                <BookOpen className="h-4 w-4 text-blue-600" /> Midterm Score Average (%)
              </label>
              <span className="font-extrabold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-md text-sm">
                {input.midtermAverage}%
              </span>
            </div>
            <input
              type="range"
              min="20"
              max="100"
              value={input.midtermAverage}
              onChange={(e) => setInput({ ...input, midtermAverage: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          {/* Slider 4: Assignment Completion */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800 flex items-center gap-1.5">
                <Award className="h-4 w-4 text-amber-600" /> Assignment Completion Rate (%)
              </label>
              <span className="font-extrabold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md text-sm">
                {input.assignmentCompletionRate}%
              </span>
            </div>
            <input
              type="range"
              min="10"
              max="100"
              value={input.assignmentCompletionRate}
              onChange={(e) => setInput({ ...input, assignmentCompletionRate: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-600"
            />
          </div>

          {/* Two Columns: Previous GPA & Parent Involvement */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            
            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Previous GPA (0.0 - 4.0)</label>
              <input
                type="number"
                step="0.1"
                min="0.0"
                max="4.0"
                value={input.previousGpa}
                onChange={(e) => setInput({ ...input, previousGpa: Math.min(4.0, Math.max(0.0, Number(e.target.value))) })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-800 mb-1">Parental Involvement</label>
              <select
                value={input.parentInvolvementScore}
                onChange={(e) => setInput({ ...input, parentInvolvementScore: Number(e.target.value) })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-800 focus:ring-2 focus:ring-indigo-500"
              >
                <option value={1}>Low Support</option>
                <option value={2}>Moderate Support</option>
                <option value={3}>High Support</option>
              </select>
            </div>

          </div>

          {/* Extracurricular Hours Slider */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold text-slate-800">Extracurricular Activity Hours (hrs/week)</label>
              <span className="font-semibold text-slate-700">{input.extracurricularHours} hrs</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={input.extracurricularHours}
              onChange={(e) => setInput({ ...input, extracurricularHours: Number(e.target.value) })}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>

        </div>

        {/* Right Column: Predicted Output Results (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Prediction Score Card */}
          <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-amber-400" /> Model Output Forecast
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                result.riskLevel === 'Low' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' :
                result.riskLevel === 'Moderate' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
                'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                {result.riskLevel} Risk Profile
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 py-3 border-y border-slate-800/80">
              <div>
                <p className="text-xs text-slate-400 font-medium">Predicted Final GPA</p>
                <p className="text-4xl font-extrabold text-white mt-1">
                  {result.predictedGpa} <span className="text-sm font-normal text-slate-400">/ 4.0</span>
                </p>
                <p className="text-xs text-indigo-300 mt-0.5">Est. {result.predictedPercentage}% Total Score</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 font-medium">Pass Probability</p>
                <p className={`text-4xl font-extrabold mt-1 ${
                  result.passProbability >= 80 ? 'text-emerald-400' : result.passProbability >= 60 ? 'text-amber-400' : 'text-rose-400'
                }`}>
                  {result.passProbability}%
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Threshold: &gt; 50%</p>
              </div>
            </div>

            {/* Risk Bar Meter */}
            <div className="mt-4 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-300 font-medium">
                <span>Calculated Vulnerability Index</span>
                <span className="font-bold">{result.riskScore} / 100</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-300 ${
                    result.riskScore > 50 ? 'bg-rose-500' : result.riskScore > 30 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${result.riskScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Key Influence Factors Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm space-y-4">
            <h4 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Model Factor Analysis
            </h4>

            <div className="space-y-3">
              {result.keyFactors.map((factor, i) => (
                <div key={i} className="flex items-start space-x-3 text-xs">
                  {factor.impact === 'positive' ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="font-bold text-slate-900">{factor.factor}</span>
                    <p className="text-slate-600 leading-normal mt-0.5">{factor.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Targeted Action Plan */}
          <div className="bg-indigo-50/70 rounded-2xl p-6 border border-indigo-200 space-y-3">
            <h4 className="text-sm font-bold text-indigo-950 flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-indigo-600" /> Improvement Recommendations
            </h4>
            <ul className="space-y-2 text-xs text-slate-800">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2 bg-white p-2.5 rounded-lg border border-indigo-100">
                  <span className="font-bold text-indigo-600">•</span>
                  <span>{rec}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
};
