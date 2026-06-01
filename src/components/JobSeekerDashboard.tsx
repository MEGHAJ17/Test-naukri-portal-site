import React, { useState } from 'react';
import { Job, Application } from '../types';
import { 
  Search, MapPin, DollarSign, Clock, CheckCircle2, 
  XCircle, Filter, Send, Mail, Briefcase, Calendar, 
  Sparkles, Check, ChevronRight, RefreshCw, X, ShieldCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JobSeekerDashboardProps {
  jobs: Job[];
  applications: Application[];
  onApply: (application: Omit<Application, 'id' | 'appliedDate' | 'status'>) => void;
  onResetData: () => void;
}

export const JobSeekerDashboard: React.FC<JobSeekerDashboardProps> = ({ 
  jobs, 
  applications, 
  onApply,
  onResetData
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompanyType, setSelectedCompanyType] = useState<'all' | 'mnc' | 'startup'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'open' | 'filled'>('all');
  
  // Apply Modal state
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  
  // State for application form
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantExp, setApplicantExp] = useState('');
  const [applicantSkills, setApplicantSkills] = useState('');
  const [applicantResume, setApplicantResume] = useState('');
  const [formError, setFormError] = useState('');

  // Search/Filters
  const filteredJobs = jobs.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedCompanyType === 'all' || job.companyType === selectedCompanyType;
    
    const matchesStatus = 
      selectedStatus === 'all' || 
      (selectedStatus === 'open' && job.status === 'open') ||
      (selectedStatus === 'filled' && job.status !== 'open');
      
    return matchesSearch && matchesType && matchesStatus;
  });

  const getStatusBadge = (status: Job['status']) => {
    switch (status) {
      case 'open':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Actively Open
          </span>
        );
      case 'filled_referral':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
            <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
            Filled by Referral (Closed)
          </span>
        );
      case 'filled_internal':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700 border border-gray-250">
            <XCircle className="w-3.5 h-3.5 text-gray-400" />
            Filled Internally / Promotion (Closed)
          </span>
        );
    }
  };

  const handleOpenApplyModal = (job: Job) => {
    setSelectedJob(job);
    setIsApplyModalOpen(true);
    setFormError('');
  };

  const handleCloseApplyModal = () => {
    setIsApplyModalOpen(false);
    setSelectedJob(null);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantPhone('');
    setApplicantExp('');
    setApplicantSkills('');
    setApplicantResume('');
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail || !applicantPhone || !applicantExp || !applicantResume) {
      setFormError('Please fill in all required fields marked with *');
      return;
    }

    if (!selectedJob) return;

    const skillsArray = applicantSkills
      ? applicantSkills.split(',').map(s => s.trim()).filter(Boolean)
      : ['HTML', 'CSS', 'JavaScript'];

    onApply({
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      companyName: selectedJob.company,
      companyType: selectedJob.companyType,
      candidateName: applicantName,
      candidateEmail: applicantEmail,
      candidatePhone: applicantPhone,
      candidateExperience: applicantExp,
      candidateSkills: skillsArray,
      candidateResume: applicantResume,
    });

    handleCloseApplyModal();
  };

  // Helper to fetch matching application for a job seekers preview
  const getApplicationForJob = (jobId: string) => {
    return applications.find(app => app.jobId === jobId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Intro / Welcome Hero */}
      <div className="bg-gradient-to-r from-indigo-900 to-indigo-800 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-md">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-200 px-3 py-1 rounded-full text-xs font-medium border border-indigo-500/30 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
            <span>Naukri 2.0: Real Salaries & Honest Work Standards Only</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Find Roles with Realistic Job Requirements
          </h2>
          <p className="mt-2 text-indigo-100 text-sm sm:text-base leading-relaxed">
            Every listing here is audited to ensure clear, fair salary details, realistic experience demands, 
            and transparent open-to-referral tracking. No more guessing if a position was already filled behind closed doors.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-indigo-950/40 border border-indigo-700/50 rounded-xl px-4 py-2.5">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">No Over-specifying</p>
                <p className="text-[11px] text-indigo-100/80">Only requirements you actually need</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-indigo-950/40 border border-indigo-700/50 rounded-xl px-4 py-2.5">
              <Check className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                <p className="text-xs text-indigo-200 font-bold uppercase tracking-wider">Referring Transparency</p>
                <p className="text-[11px] text-indigo-100/80">Know precisely if filled via referrals</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Filter Rails & Quick Progress Check */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Filters Panel */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <span className="font-bold text-gray-950 flex items-center gap-2">
                <Filter className="w-4 h-4 text-indigo-600" />
                Refine Job Postings
              </span>
              <button 
                onClick={() => { setSearchTerm(''); setSelectedCompanyType('all'); setSelectedStatus('all'); }}
                className="text-xs text-gray-400 hover:text-indigo-600 font-medium transition"
              >
                Reset All
              </button>
            </div>

            {/* Keyword Search */}
            <div className="space-y-1.5 mb-4">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Search Keywords</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="e.g. Google, Senior, React..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-50/70 border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-100 focus:border-indigo-600 transition"
                />
              </div>
            </div>

            {/* Scale Filter */}
            <div className="space-y-1.5 mb-4">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Company Classification</label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  onClick={() => setSelectedCompanyType('all')}
                  className={`text-xs font-medium py-1.5 px-2.5 rounded-lg border text-center transition ${
                    selectedCompanyType === 'all'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                >
                  All
                </button>
                <button
                  onClick={() => setSelectedCompanyType('mnc')}
                  className={`text-xs font-medium py-1.5 px-2.5 rounded-lg border text-center transition ${
                    selectedCompanyType === 'mnc'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                >
                  MNCs
                </button>
                <button
                  onClick={() => setSelectedCompanyType('startup')}
                  className={`text-xs font-medium py-1.5 px-2.5 rounded-lg border text-center transition ${
                    selectedCompanyType === 'startup'
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border-gray-200'
                  }`}
                >
                  Startups
                </button>
              </div>
            </div>

            {/* Status Filter */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Availability</label>
              <div className="space-y-1.5">
                <label className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                  <input
                    type="radio"
                    name="status-filter"
                    checked={selectedStatus === 'all'}
                    onChange={() => setSelectedStatus('all')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-xs font-medium text-gray-700">All Jobs (Open & Filled)</span>
                </label>
                <label className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                  <input
                    type="radio"
                    name="status-filter"
                    checked={selectedStatus === 'open'}
                    onChange={() => setSelectedStatus('open')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-xs font-medium text-gray-700">Open Jobs Only</span>
                </label>
                <label className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer transition">
                  <input
                    type="radio"
                    name="status-filter"
                    checked={selectedStatus === 'filled'}
                    onChange={() => setSelectedStatus('filled')}
                    className="text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="text-xs font-medium text-gray-700">Filled / Referral Tracks</span>
                </label>
              </div>
            </div>
          </div>

          {/* User's Submitted Applications (Live status feedback area) */}
          <div className="bg-white rounded-2xl border border-gray-150 p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
              <span className="font-bold text-gray-950 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-emerald-600" />
                Your Applications ({applications.length})
              </span>
            </div>

            {applications.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-xs text-gray-400">You haven't applied to any jobs yet.</p>
                <p className="text-[11px] text-gray-400 mt-1">Select an open job on the right to start!</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-96 overflow-y-auto pr-1">
                {applications.map(app => (
                  <div key={app.id} className="p-3 bg-gray-50/70 border border-gray-100 rounded-xl space-y-2 hover:border-indigo-100 transition">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-bold text-gray-950 line-clamp-1">{app.jobTitle}</h4>
                        <p className="text-[10px] text-gray-500">{app.companyName}</p>
                      </div>
                      
                      {/* Interactive funnel badge colors for testing status */}
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        app.status === 'applied' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        app.status === 'screening' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                        app.status === 'interviewing' ? 'bg-purple-100 text-purple-800 font-bold border border-purple-200 animate-pulse' :
                        app.status === 'offered' ? 'bg-emerald-100 text-emerald-800 font-bold border border-emerald-200' :
                        app.status === 'hired' ? 'bg-emerald-600 text-white' :
                        'bg-red-50 text-red-700 border border-red-200'
                      }`}>
                        {app.status.toUpperCase()}
                      </span>
                    </div>

                    {/* Timeline Tracker display */}
                    <div className="pt-1.5 border-t border-gray-100/50 flex flex-col gap-1.5">
                      <p className="text-[10px] text-gray-400">
                        Applied Date: <span className="text-gray-600">{app.appliedDate}</span>
                      </p>
                      
                      {app.interviewDate && (
                        <div className="bg-purple-50/70 border border-purple-100 rounded-lg p-2 flex flex-col gap-1 text-[11px] text-purple-950">
                          <p className="font-bold flex items-center justify-between">
                            <span>📅 Interview Scheduled</span>
                            <span className="bg-purple-100 text-purple-800 px-1.5 py-0.2 rounded text-[9px] uppercase font-bold">{app.interviewType}</span>
                          </p>
                          <p className="text-[10px]">
                            {new Date(app.interviewDate).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                          </p>
                          <a 
                            href={app.interviewLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-purple-700 hover:underline mt-0.5 text-[10px]"
                          >
                            Join Online Interview ↗
                          </a>
                        </div>
                      )}

                      {app.notes && !app.interviewDate && (
                        <p className="text-[11px] text-gray-500 italic bg-gray-100 p-1.5 rounded-lg">
                          Feedback: "{app.notes}"
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Simulation reset button for testing */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-end">
              <button
                onClick={onResetData}
                className="flex items-center gap-1 text-[10px] font-medium text-red-500 hover:text-red-700 transition"
                title="Reset simulation data back to initial mock values"
              >
                <RefreshCw className="w-3 h-3" />
                Reset Mock Data
              </button>
            </div>
          </div>

        </div>

        {/* Right Side: Available Job Listings */}
        <div className="lg:col-span-8 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 tracking-tight">
              Audit-Verified Opportunities ({filteredJobs.length})
            </h3>
            <span className="text-xs text-gray-500">
              Only transparent postings are permitted
            </span>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="bg-white rounded-2xl border border-gray-150 p-12 text-center">
              <Briefcase className="w-8 h-8 text-gray-300 mx-auto mb-3" />
              <p className="text-sm font-semibold text-gray-800">No vacancies match your criteria</p>
              <p className="text-xs text-gray-500 mt-1">Try resetting search keywords or active selectors.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredJobs.map(job => {
                const alreadyApplied = getApplicationForJob(job.id);
                return (
                  <div 
                    key={job.id} 
                    id={`job-card-${job.id}`}
                    className={`bg-white rounded-2xl border transition-all duration-200 p-5 sm:p-6 ${
                      job.status === 'open' 
                        ? 'border-gray-200 hover:border-indigo-400 hover:shadow-md' 
                        : 'border-gray-150 bg-gray-50/20 opacity-85'
                    }`}
                  >
                    {/* Header: Company Logo + Title */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex items-start space-x-4">
                        {/* Custom Letter Avatar logo */}
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-sm shrink-0 ${
                          job.companyType === 'mnc' ? 'bg-blue-600' : 'bg-emerald-600'
                        }`}>
                          {job.logo}
                        </div>
                        <div>
                          <div className="flex gap-2 flex-wrap items-center">
                            <h4 className="text-base font-extrabold text-gray-950 tracking-tight">
                              {job.title}
                            </h4>
                            <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded uppercase ${
                              job.companyType === 'mnc' 
                                ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                                : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                            }`}>
                              {job.companyType === 'mnc' ? 'MNC Enterprise' : 'Startup / Private'}
                            </span>
                          </div>
                          
                          <p className="text-sm font-bold text-indigo-950 mt-0.5">
                            {job.company}
                          </p>

                          {/* Metadata row */}
                          <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-2 text-xs text-gray-500">
                            <span className="flex items-center gap-1 font-medium bg-gray-50 py-0.5 px-2 rounded border border-gray-100 text-gray-600">
                              <MapPin className="w-3.5 h-3.5 text-gray-400" />
                              {job.location}
                            </span>
                            <span className="flex items-center gap-1 font-medium bg-gray-50 py-0.5 px-2 rounded border border-gray-100 text-gray-600">
                              <Clock className="w-3.5 h-3.5 text-gray-400" />
                              Exp: {job.experienceNeeded}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Status Badges */}
                      <div className="flex flex-col items-start sm:items-end space-y-2 mt-1 shrink-0">
                        {getStatusBadge(job.status)}
                        
                        <div className="flex items-center gap-1 font-mono text-sm font-bold text-emerald-800 bg-emerald-50/80 px-2.5 py-1 rounded-md border border-emerald-100/50">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{job.salary}</span>
                        </div>
                      </div>
                    </div>

                    {/* Body: Job description */}
                    <div className="mt-4 pt-3.5 border-t border-gray-100">
                      <p className="text-xs text-gray-700 leading-relaxed font-normal">
                        {job.description}
                      </p>
                    </div>

                    {/* Requirements box (no over-specifying badge) */}
                    <div className="mt-4 bg-gray-50/70 border border-gray-100 rounded-xl p-3.5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                          Fair Minimum Requirements (Audited)
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-indigo-700 font-semibold bg-indigo-50 px-2 py-0.5 rounded">
                          <ShieldCheck className="w-3 h-3" />
                          No Unrealistic Expectations
                        </div>
                      </div>
                      <ul className="space-y-1.5">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="text-xs text-gray-700 flex items-start gap-1.5">
                            <span className="text-indigo-600 font-bold shrink-0 mt-0.5">•</span>
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Audited referral details (transparent) */}
                    <div className="mt-3 text-[11px] flex items-center justify-between bg-zinc-50 border border-zinc-150 rounded-lg py-2 px-3 text-gray-600">
                      <span>
                        📂 <strong>Referral Track:</strong> {job.referralContact ? job.referralContact : 'Direct Apply track'}
                      </span>
                      <span>
                        📧 <strong>Hiring Desk:</strong> {job.contactEmail}
                      </span>
                    </div>

                    {/* Action buttons */}
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
                      <p className="text-[10px] text-gray-400">
                        Posted {job.postedDate}
                      </p>

                      <div>
                        {alreadyApplied ? (
                          <button
                            disabled
                            className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold py-2 px-4 rounded-xl cursor-default flex items-center gap-1.5"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            Applied (Status: {alreadyApplied.status.toUpperCase()})
                          </button>
                        ) : job.status !== 'open' ? (
                          <button
                            disabled
                            className="bg-gray-100 text-gray-400 border border-gray-200 text-xs font-medium py-2 px-4 rounded-xl cursor-not-allowed"
                          >
                            Position Closed
                          </button>
                        ) : (
                          <button
                            onClick={() => handleOpenApplyModal(job)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-5 rounded-xl transition duration-150 flex items-center gap-1.5 shadow-sm hover:shadow"
                          >
                            <Send className="w-3.5 h-3.5" />
                            Apply Direct
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

      {/* Slide-over application modal */}
      <AnimatePresence>
        {isApplyModalOpen && selectedJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-gray-200"
            >
              <div className="flex justify-between items-start pb-4 border-b border-gray-100">
                <div>
                  <span className="text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-100 rounded px-2.5 py-0.5 font-bold uppercase tracking-wide">
                    Fair Direct Path
                  </span>
                  <h3 className="text-lg font-extrabold text-gray-900 tracking-tight mt-1">
                    Apply to {selectedJob.title}
                  </h3>
                  <p className="text-xs text-indigo-950 font-semibold">{selectedJob.company}</p>
                </div>
                <button 
                  onClick={handleCloseApplyModal}
                  className="p-1 text-gray-450 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmitApplication} className="space-y-4 mt-4">
                {formError && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-700 font-medium">
                    ⚠️ {formError}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 block">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 block">Phone Number *</label>
                    <input
                      type="text"
                      required
                      placeholder="+91 XXXXX XXXXX"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-gray-700 block">Years of Relevant Exp *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2.5 Years"
                      value={applicantExp}
                      onChange={(e) => setApplicantExp(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 block">Skills (Comma-separated)</label>
                  <input
                    type="text"
                    placeholder="React, TypeScript, NodeJS, Tailwind"
                    value={applicantSkills}
                    onChange={(e) => setApplicantSkills(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                  />
                  <p className="text-[10px] text-gray-400">Separate elements with commas to visualize as recruiter chips</p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-gray-700 block">Describe your experience & motivation *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Short introduction detailing your project expertise, work ethics, and coding experience..."
                    value={applicantResume}
                    onChange={(e) => setApplicantResume(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:ring-2 focus:ring-indigo-100 focus:outline-none focus:border-indigo-600 transition"
                  />
                </div>

                <div className="bg-gray-50 rounded-xl p-3 border border-gray-150">
                  <p className="text-[11px] font-medium text-gray-600 tracking-tight leading-relaxed">
                    🙋 <strong>Ethical Notice:</strong> Applying immediately adds you to the employer's screening database. Switch roles using the switcher at the top to process the candidate, change status columns, and schedule simplified interviews.
                  </p>
                </div>

                <div className="flex items-center justify-end space-x-3 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={handleCloseApplyModal}
                    className="text-xs text-gray-500 hover:text-gray-800 font-medium py-2 px-4 rounded-xl border border-gray-200 hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 px-5 rounded-xl transition shadow flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Submit Application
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
