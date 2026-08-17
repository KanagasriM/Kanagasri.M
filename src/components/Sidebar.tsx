import React from 'react';
import { 
  BarChart3, 
  Users, 
  BrainCircuit, 
  Sparkles, 
  FileSpreadsheet, 
  GraduationCap, 
  AlertTriangle,
  ChevronRight,
  X
} from 'lucide-react';
import { Student } from '../types';

interface SidebarProps {
  activeTab: 'overview' | 'directory' | 'predictor' | 'ai-advisor' | 'data';
  setActiveTab: (tab: 'overview' | 'directory' | 'predictor' | 'ai-advisor' | 'data') => void;
  students: Student[];
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  students,
  isOpenMobile,
  onCloseMobile
}) => {
  // Calculate at-risk count
  const atRiskCount = students.filter(s => 
    s.riskLevel === 'High' || s.overallGpa < 2.5 || s.overallAttendance < 72 || s.overallPercentage < 65
  ).length;

  interface NavItem {
    id: 'overview' | 'directory' | 'predictor' | 'ai-advisor' | 'data';
    label: string;
    icon: React.ElementType;
    badge: string | null;
    badgeColor?: string;
  }

  const navItems: NavItem[] = [
    {
      id: 'overview',
      label: 'Class Overview',
      icon: BarChart3,
      badge: null
    },
    {
      id: 'directory',
      label: 'Student Directory',
      icon: Users,
      badge: atRiskCount > 0 ? `${atRiskCount} At Risk` : null,
      badgeColor: 'bg-rose-100 text-rose-800 border-rose-200'
    },
    {
      id: 'predictor',
      label: 'Predictive Model',
      icon: BrainCircuit,
      badge: 'ML Engine',
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    },
    {
      id: 'ai-advisor',
      label: 'AI Academic Advisor',
      icon: Sparkles,
      badge: 'Gemini 3.6',
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    },
    {
      id: 'data',
      label: 'Data Management',
      icon: FileSpreadsheet,
      badge: null
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 transition-transform duration-300 ease-in-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/20">
              E
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-lg tracking-tight text-slate-900">EduPulse</span>
                <span className="text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-1.5 py-0.2 rounded-full">v2.4</span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium">Academic Performance Analytics</p>
            </div>
          </div>

          <button 
            onClick={onCloseMobile}
            className="lg:hidden p-1 text-slate-400 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Analytics Console
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  onCloseMobile();
                }}
                className={`
                  w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all cursor-pointer group
                  ${isActive 
                    ? 'bg-indigo-50/90 text-indigo-700 font-bold shadow-xs border border-indigo-100/80' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`h-4 w-4 ${isActive ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${item.badgeColor || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Neural Model Widget */}
        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-lg space-y-3 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
            
            <div className="flex items-center justify-between text-xs">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">ML Model Engine</span>
              <span className="text-[10px] font-extrabold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                Active
              </span>
            </div>

            <div>
              <p className="text-xs font-bold text-white">v2.4 Neural Diagnostic</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Threshold: GPA &lt; 2.5 / Att &lt; 72%</p>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-[10px] text-slate-400 font-medium">
                <span>Diagnostic Precision</span>
                <span className="font-bold text-indigo-300">94.8%</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-500 w-[94%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
