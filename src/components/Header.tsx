import React from 'react';
import { 
  Menu, 
  Search, 
  Plus, 
  RotateCcw, 
  Calendar, 
  ChevronDown,
  Bell
} from 'lucide-react';

interface HeaderProps {
  activeTabTitle: string;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedBatch: string;
  setSelectedBatch: (b: string) => void;
  batches: string[];
  onOpenAddModal: () => void;
  onResetData: () => void;
  onToggleMobileSidebar: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTabTitle,
  searchQuery,
  setSearchQuery,
  selectedBatch,
  setSelectedBatch,
  batches,
  onOpenAddModal,
  onResetData,
  onToggleMobileSidebar
}) => {
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between shrink-0 sticky top-0 z-30 shadow-xs">
      
      {/* Left Title & Mobile Menu Trigger */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleMobileSidebar}
          className="lg:hidden p-2 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors"
          title="Toggle Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
            {activeTabTitle}
          </h1>
          <p className="text-[11px] text-slate-400 hidden sm:block">Academic Year 2026 • Live Student Performance Tracking</p>
        </div>
      </div>

      {/* Right Action Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        
        {/* Search Box */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search student or roll no..."
            className="pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 text-xs rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-48 sm:w-56 transition-all"
          />
        </div>

        {/* Batch Filter Selector */}
        <select
          value={selectedBatch}
          onChange={(e) => setSelectedBatch(e.target.value)}
          className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-semibold rounded-xl px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
        >
          <option value="ALL">All Batches</option>
          {batches.map((b) => (
            <option key={b} value={b}>Batch {b}</option>
          ))}
        </select>

        {/* Add Student CTA */}
        <button
          onClick={onOpenAddModal}
          className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-xs shrink-0"
        >
          <Plus className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Add Student</span>
        </button>

        {/* Reset Dataset Button */}
        <button
          onClick={onResetData}
          title="Reset Sample Dataset"
          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors cursor-pointer border border-slate-200 shrink-0"
        >
          <RotateCcw className="h-4 w-4" />
        </button>

        {/* Academic Year Info & User Avatar */}
        <div className="pl-2 border-l border-slate-200 hidden xl:flex items-center gap-3">
          <div className="text-right text-[11px]">
            <p className="font-semibold text-slate-800">Academic Term 2026</p>
            <p className="text-slate-400">Updated: Today, 09:42 AM</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold border border-indigo-200 flex items-center justify-center text-xs shadow-2xs">
            AP
          </div>
        </div>

      </div>
    </header>
  );
};
