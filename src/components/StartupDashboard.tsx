import React, { useState } from 'react';
import { Application, Job } from '../types';
import { 
  Users, CheckCircle, Clock, Calendar, Mail, Phone, ExternalLink,
  ChevronRight, ChevronLeft, ArrowRight, UserCheck, X, XCircle, 
  MapPin, Plus, Sparkles, Sliders, Play, Trash2, CalendarRange, 
  Video, Coffee, Edit2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StartupDashboardProps {
  applications: Application[];
  jobs: Job[];
  onUpdateStatus: (id: string, status: Application['status']) => void;
  onScheduleInterview: (
    id: string, 
    date: string, 
    type: Application['interviewType'], 
    link: string,
    notes?: string
  ) => void;
  onDeleteApplication?: (id: string) => void;
}

const FUNNEL_COLUMNS: { key: Application['status']; label: string; bg: string; text: string; dot: string }[] = [
  { key: 'applied', label: 'Inbox (Applied)', bg: 'bg-blue-50/50 border-blue-100', text: 'text-blue-900', dot: 'bg-blue-500' },
  { key: 'screening', label: 'Screening', bg: 'bg-amber-50/50 border-amber-100', text: 'text-amber-900', dot: 'bg-amber-500' },
  { key: 'interviewing', label: 'Interview Scheduled', bg: 'bg-purple-50/50 border-purple-100', text: 'text-purple-900', dot: 'bg-purple-500' },
  { key: 'offered', label: 'Offered / Accepted', bg: 'bg-emerald-50/50 border-emerald-105', text: 'text-emerald-950', dot: 'bg-emerald-500' },
  { key: 'rejected', label: 'Archived (Rejected)', bg: 'bg-red-50/50 border-red-100', text: 'text-red-900', dot: 'bg-red-500' }
];

export const StartupDashboard: React.FC<StartupDashboardProps> = ({
  applications,
  jobs,
  onUpdateStatus,
  onScheduleInterview,
  onDeleteApplication
}) => {
  const startupJobs = jobs.filter(j => j.companyType === 'startup');
  const [selectedJobFilter, setSelectedJobFilter] = useState<string>('all');
  
  // Track selected candidate for detailed view and interview scheduling
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  
  // Interview Form state
  const [interviewDate, setInterviewDate] = useState('');
  const [interviewType, setInterviewType] = useState<Application['interviewType']>('technical');
  const [interviewLink, setInterviewLink] = useState('https://meet.google.com/xuv-bgrw-mka');
  const [recruiterNotes, setRecruiterNotes] = useState('');
  
  // Filter apps centered on selected job post
  const displayedApps = applications.filter(app => {
    // Only display applications belonging to startups/small private companies
    if (app.companyType !== 'startup' && app.companyType !== 'private') return false;
    
    if (selectedJobFilter !== 'all') {
      return app.jobId === selectedJobFilter;
    }
    return true;
  });

  const handleOpenScheduler = (app: Application) => {
    setSelectedApp(app);
    // Autofill defaults if scheduled already
    if (app.interviewDate) {
      setInterviewDate(app.interviewDate);
      setInterviewType(app.interviewType || 'technical');
      setInterviewLink(app.interviewLink || 'https://meet.google.com/xuv-bgrw-mka');
      setRecruiterNotes(app.notes || '');
    } else {
      // Set to tomorrow at 11 AM as default
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(11, 0, 0, 0);
      const isoWithNoTimezone = tomorrow.toISOString().slice(0, 16);
      setInterviewDate(isoWithNoTimezone);
      setInterviewType('technical');
      setInterviewLink('https://meet.google.com/qrs-twuv-xyz');
      setRecruiterNotes('');
    }
  };

  const handleCloseScheduler = () => {
    setSelectedApp(null);
  };

  const handleSaveSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp || !interviewDate) return;

    onScheduleInterview(
      selectedApp.id, 
      interviewDate, 
      interviewType, 
      interviewLink,
      recruiterNotes
    );

    handleCloseScheduler();
  };

  const handleQuickStatusChange = (appId: string, currentStatus: Application['status'], direction: 'next' | 'prev') => {
    const statuses: Application['status'][] = ['applied', 'screening', 'interviewing', 'offered', 'rejected'];
    const currentIndex = statuses.indexOf(currentStatus);
    
    if (direction === 'next' && currentIndex < statuses.length - 1) {
      onUpdateStatus(appId, statuses[currentIndex + 1]);
    } else if (direction === 'prev' && currentIndex > 0) {
      onUpdateStatus(appId, statuses[currentIndex - 1]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Intro section */}
      <div className="bg-emerald-950 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-md">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-200 px-3 py-1 rounded-full text-xs font-medium border border-emerald-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-emerald-300" />
            <span>Interactive Recruiter Funnel</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            Startup & Private Entity Recruiting Hub
          </h2>
          <p className="mt-2 text-emerald-100 text-sm leading-relaxed">
            Move away from complicated spreadsheets. Track candidate files across five fluid states using simplified action 
            triggers and arrange online interviews in one click. Everything is synchronized in real-time.
          </p>

          {/* Quick Filters for Jobs */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
              Filter Pipeline by Job:
            </span>
            <div className="flex bg-emerald-900 border border-emerald-800 rounded-xl p-1 max-w-md">
              <button
                onClick={() => setSelectedJobFilter('all')}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-bold transition ${
                  selectedJobFilter === 'all' 
                    ? 'bg-emerald-600 text-white' 
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                All Vacancies ({startupJobs.length + 1})
              </button>
              {startupJobs.map(j => (
                <button
                  key={j.id}
                  onClick={() => setSelectedJobFilter(j.id)}
                  className={`text-xs px-3.5 py-1.5 rounded-lg font-bold transition line-clamp-1 truncate max-w-[150px] ${
                    selectedJobFilter === j.id 
                      ? 'bg-emerald-600 text-white shadow' 
                      : 'text-emerald-200 hover:text-white_90'
                  }`}
                  title={`${j.title} at ${j.company}`}
                >
                  {j.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Kanban Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {FUNNEL_COLUMNS.map(column => {
          const colApps = displayedApps.filter(app => app.status === column.key);
          
          return (
            <div 
              key={column.key} 
              className={`bg-white rounded-2xl border ${column.bg} p-4 flex flex-col min-h-[60vh]`}
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 border-b border-gray-150 mb-4 sticky top-0 bg-transparent">
                <span className={`text-xs font-extrabold ${column.text} flex items-center gap-2 tracking-wide uppercase`}>
                  <span className={`w-2 h-2 rounded-full ${column.dot}`}></span>
                  {column.label}
                </span>

                <span className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${column.text} bg-white border`}>
                  {colApps.length}
                </span>
              </div>

              {/* Candidates in this Status */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[70vh] pr-1">
                {colApps.length === 0 ? (
                  <div className="border border-dashed border-gray-200 rounded-xl p-6 text-center py-10">
                    <p className="text-[11px] text-gray-400 font-medium">No candidates in this tier</p>
                  </div>
                ) : (
                  colApps.map(app => (
                    <div 
                      key={app.id} 
                      className="bg-white border border-gray-150 rounded-xl p-3 shadow-sm hover:border-emerald-300 transition duration-150 space-y-2 relative group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-xs font-extrabold text-gray-950 tracking-tight">{app.candidateName}</h4>
                          <p className="text-[10px] text-gray-500 font-medium">{app.jobTitle}</p>
                        </div>
                        
                        {onDeleteApplication && (
                          <button
                            onClick={() => onDeleteApplication(app.id)}
                            className="text-gray-300 hover:text-red-500 rounded p-1 transition opacity-0 group-hover:opacity-100"
                            title="Remove Application record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Candidate Exp & Chips */}
                      <div className="flex flex-wrap gap-1">
                        <span className="text-[9px] bg-gray-50 font-bold border rounded px-1.5 py-0.2 text-gray-600">
                          Exp: {app.candidateExperience}
                        </span>
                        {app.candidateSkills.slice(0, 3).map((skill, sIdx) => (
                          <span key={sIdx} className="text-[9px] bg-indigo-50 font-bold text-indigo-700 rounded px-1 py-0.2">
                            {skill}
                          </span>
                        ))}
                        {app.candidateSkills.length > 3 && (
                          <span className="text-[9px] bg-gray-100 rounded px-1 py-0.2 text-gray-500">
                            +{app.candidateSkills.length - 3}
                          </span>
                        )}
                      </div>

                      <p className="text-[10px] text-gray-600 line-clamp-2 italic">
                        "{app.candidateResume}"
                      </p>

                      {/* Timeline status details if interview is planned */}
                      {app.status === 'interviewing' && app.interviewDate && (
                        <div className="bg-purple-50 text-purple-900 rounded-lg p-2 border border-purple-150 text-[10px] space-y-1">
                          <p className="font-bold flex items-center gap-1">
                            <Video className="w-3 h-3 text-purple-600" />
                            {app.interviewType?.toUpperCase()} Interview
                          </p>
                          <p className="text-[9px] text-purple-800">
                            {new Date(app.interviewDate).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      )}

                      {/* Quick Controls: Move between states */}
                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between gap-1.5">
                        
                        {/* Interview scheduler trigger */}
                        <button
                          onClick={() => handleOpenScheduler(app)}
                          className="text-[10px] text-indigo-600 font-bold hover:underline inline-flex items-center gap-1"
                        >
                          <CalendarRange className="w-3 h-3" />
                          {app.interviewDate ? 'Update Slot' : 'Schedule'}
                        </button>

                        <div className="flex items-center gap-1">
                          <button
                            disabled={column.key === 'applied'}
                            onClick={() => handleQuickStatusChange(app.id, app.status, 'prev')}
                            className={`p-0.5 rounded border transition ${
                              column.key === 'applied' 
                                ? 'text-gray-300 bg-gray-50 border-gray-100 cursor-not-allowed' 
                                : 'text-gray-600 hover:bg-gray-50 border-gray-200'
                            }`}
                            title="Move back"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                          </button>

                          <button
                            disabled={column.key === 'rejected'}
                            onClick={() => handleQuickStatusChange(app.id, app.status, 'next')}
                            className={`p-0.5 rounded border transition ${
                              column.key === 'rejected' 
                                ? 'text-gray-300 bg-gray-50 border-gray-150 cursor-not-allowed' 
                                : 'text-gray-650 hover:bg-gray-50 border-gray-210'
                            }`}
                            title="Move forward"
                          >
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>

                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating Scheduler Modal */}
      <AnimatePresence>
        {selectedApp && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200"
            >
              <div className="flex justify-between items-start pb-4 border-b border-gray-150">
                <div>
                  <span className="text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-150 rounded px-2.5 py-0.5 font-bold uppercase tracking-wider">
                    Candidate Scheduler
                  </span>
                  <h3 className="text-base font-extrabold text-gray-950 tracking-tight mt-1.5">
                    Simplify Interview for {selectedApp.candidateName}
                  </h3>
                  <p className="text-xs text-gray-500">Applying to: {selectedApp.jobTitle}</p>
                </div>
                <button 
                  onClick={handleCloseScheduler}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Candidate Quick Stats overview */}
              <div className="my-4 bg-gray-50 rounded-xl p-3.5 border border-gray-150 text-xs text-gray-700 space-y-1.5">
                <p>📧 Candidate Email: <strong>{selectedApp.candidateEmail}</strong></p>
                <p>📞 Phone Number: <strong>{selectedApp.candidatePhone}</strong></p>
                <div className="flex flex-wrap gap-1 pt-1.5">
                  {selectedApp.candidateSkills.map((skill, idx) => (
                    <span key={idx} className="bg-gray-200/80 text-gray-800 text-[10px] rounded py-0.5 px-1.5 font-medium border border-gray-300/40">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSaveSchedule} className="space-y-4 text-left">
                
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Date & Time *</label>
                  <input
                    type="datetime-local"
                    required
                    value={interviewDate}
                    onChange={(e) => setInterviewDate(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-100 focus:outline-none focus:border-emerald-600 transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Interview Format</label>
                    <select
                      value={interviewType}
                      onChange={(e) => setInterviewType(e.target.value as Application['interviewType'])}
                      className="w-full bg-gray-50 border border-gray-250 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-emerald-100 focus:outline-none focus:border-emerald-600 transition"
                    >
                      <option value="technical">Technical Code Round</option>
                      <option value="hr">Behavioral & HR Align</option>
                      <option value="managerial">Hiring Managerial Q/A</option>
                      <option value="system_design">System Design & Specs</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Candidate Funnel Shift</label>
                    <div className="p-2 py-1.5 bg-purple-50 text-purple-900 border border-purple-150 rounded-lg text-xs font-bold text-center">
                      Auto Moves to [Interview]
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Meeting / Call Video Link</label>
                  <div className="relative">
                    <Video className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                      type="url"
                      required
                      placeholder="e.g. https://meet.google.com/abc-defg-hij"
                      value={interviewLink}
                      onChange={(e) => setInterviewLink(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-9 pr-3 py-2 text-xs focus:ring-2 focus:ring-emerald-100 focus:outline-none focus:border-emerald-600 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Recruiter Evaluation Note / Comments</label>
                  <textarea
                    rows={3}
                    placeholder="Provide context or guidelines for this interview slot... (E.g. Let's dig deep into their NodeJS experience)"
                    value={recruiterNotes}
                    onChange={(e) => setRecruiterNotes(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-emerald-100 focus:outline-none focus:border-emerald-600 transition"
                  />
                </div>

                <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-150 text-[10px] text-emerald-950">
                  ⚡ <strong>Sync Note:</strong> Saving will immediately shift this candidate to <strong>"Interview Scheduled"</strong>, send a notification simulation, and configure joining coordinates reachable on the candidate's personal timeline.
                </div>

                <div className="flex justify-end space-x-3 pt-3 border-t border-gray-150">
                  <button
                    type="button"
                    onClick={handleCloseScheduler}
                    className="text-xs text-gray-500 hover:text-gray-800 font-medium py-2 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2 px-5 rounded-xl transition shadow flex items-center gap-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    Schedule Interview Slot
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
