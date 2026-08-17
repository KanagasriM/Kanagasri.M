import React, { useState, useEffect, useMemo } from 'react';
import { INITIAL_STUDENTS } from './data/mockStudents';
import { Student } from './types';
import { calculateClassSummary } from './utils/analysisEngine';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { OverviewDashboard } from './components/OverviewDashboard';
import { StudentDirectory } from './components/StudentDirectory';
import { PerformancePredictor } from './components/PerformancePredictor';
import { AIAdvisor } from './components/AIAdvisor';
import { DataManagement } from './components/DataManagement';

export default function App() {
  const [students, setStudents] = useState<Student[]>(() => {
    try {
      const saved = localStorage.getItem('student_performance_roster_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('LocalStorage load error:', e);
    }
    return INITIAL_STUDENTS;
  });

  const [activeTab, setActiveTab] = useState<'overview' | 'directory' | 'predictor' | 'ai-advisor' | 'data'>('overview');
  const [selectedBatch, setSelectedBatch] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isOpenMobile, setIsOpenMobile] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem('student_performance_roster_v2', JSON.stringify(students));
    } catch (e) {
      console.warn('LocalStorage save error:', e);
    }
  }, [students]);

  // Extract unique batches
  const batches = useMemo(() => {
    const set = new Set<string>();
    students.forEach(s => {
      if (s.classBatch) set.add(s.classBatch);
    });
    return Array.from(set).sort();
  }, [students]);

  // Filter students based on Batch
  const batchFilteredStudents = useMemo(() => {
    if (selectedBatch === 'ALL') return students;
    return students.filter(s => s.classBatch === selectedBatch);
  }, [students, selectedBatch]);

  // Calculate Summary Metrics
  const summary = useMemo(() => {
    return calculateClassSummary(batchFilteredStudents);
  }, [batchFilteredStudents]);

  // Handlers
  const handleAddStudent = (newStudent: Student) => {
    setStudents(prev => [newStudent, ...prev]);
  };

  const handleUpdateStudent = (updated: Student) => {
    setStudents(prev => prev.map(s => s.id === updated.id ? updated : s));
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    if (selectedStudent?.id === id) setSelectedStudent(null);
  };

  const handleResetData = () => {
    setStudents(INITIAL_STUDENTS);
    localStorage.removeItem('student_performance_roster_v2');
    setSelectedStudent(null);
  };

  const getActiveTabTitle = () => {
    switch (activeTab) {
      case 'overview': return 'Student Performance Analysis';
      case 'directory': return 'Student Directory & Diagnostics';
      case 'predictor': return 'Predictive Performance Model';
      case 'ai-advisor': return 'AI Academic Advisor';
      case 'data': return 'Student Data Management';
      default: return 'Student Analytics';
    }
  };

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-800 font-sans overflow-hidden antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        students={students}
        isOpenMobile={isOpenMobile}
        onCloseMobile={() => setIsOpenMobile(false)}
      />

      {/* Main App Workspace */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        
        {/* Header Bar */}
        <Header
          activeTabTitle={getActiveTabTitle()}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedBatch={selectedBatch}
          setSelectedBatch={setSelectedBatch}
          batches={batches}
          onOpenAddModal={() => setActiveTab('data')}
          onResetData={handleResetData}
          onToggleMobileSidebar={() => setIsOpenMobile(prev => !prev)}
        />

        {/* Content Body Canvas */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {activeTab === 'overview' && (
              <OverviewDashboard
                summary={summary}
                students={batchFilteredStudents}
                onSelectStudent={(student) => {
                  setSelectedStudent(student);
                  setActiveTab('directory');
                }}
                onNavigateToPredictor={() => setActiveTab('predictor')}
                onNavigateToAiAdvisor={() => setActiveTab('ai-advisor')}
              />
            )}

            {activeTab === 'directory' && (
              <StudentDirectory
                students={students}
                selectedStudent={selectedStudent}
                onSelectStudent={setSelectedStudent}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                selectedBatch={selectedBatch}
                setSelectedBatch={setSelectedBatch}
              />
            )}

            {activeTab === 'predictor' && (
              <PerformancePredictor />
            )}

            {activeTab === 'ai-advisor' && (
              <AIAdvisor
                students={batchFilteredStudents}
                selectedBatch={selectedBatch}
              />
            )}

            {activeTab === 'data' && (
              <DataManagement
                students={students}
                onAddStudent={handleAddStudent}
                onUpdateStudent={handleUpdateStudent}
                onDeleteStudent={handleDeleteStudent}
                onResetData={handleResetData}
                batches={batches}
              />
            )}
          </div>
        </main>

      </div>

    </div>
  );
}
