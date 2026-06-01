/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Job, Application, UserRole } from './types';
import { INITIAL_JOBS, INITIAL_APPLICATIONS } from './data/initialData';
import { RoleSwitcher } from './components/RoleSwitcher';
import { JobSeekerDashboard } from './components/JobSeekerDashboard';
import { MncJobView } from './components/MncJobView';
import { StartupDashboard } from './components/StartupDashboard';
import { Briefcase, Building, ShieldCheck, Mail, GitCommit, Heart } from 'lucide-react';

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>('seeker');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);

  // Load state from localStorage on init
  useEffect(() => {
    const savedJobs = localStorage.getItem('ethicalport_jobs');
    const savedApplications = localStorage.getItem('ethicalport_applications');

    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    } else {
      setJobs(INITIAL_JOBS);
      localStorage.setItem('ethicalport_jobs', JSON.stringify(INITIAL_JOBS));
    }

    if (savedApplications) {
      setApplications(JSON.parse(savedApplications));
    } else {
      setApplications(INITIAL_APPLICATIONS);
      localStorage.setItem('ethicalport_applications', JSON.stringify(INITIAL_APPLICATIONS));
    }
  }, []);

  // Save changes to localStorage whenever state updates
  const saveJobsToLocalStorage = (updatedJobs: Job[]) => {
    setJobs(updatedJobs);
    localStorage.setItem('ethicalport_jobs', JSON.stringify(updatedJobs));
  };

  const saveApplicationsToLocalStorage = (updatedApps: Application[]) => {
    setApplications(updatedApps);
    localStorage.setItem('ethicalport_applications', JSON.stringify(updatedApps));
  };

  // Job Seeker Action: Apply to a job
  const handleApply = (newApplyData: Omit<Application, 'id' | 'appliedDate' | 'status'>) => {
    const newApplication: Application = {
      ...newApplyData,
      id: `app-custom-${Date.now()}`,
      status: 'applied',
      appliedDate: new Date().toISOString().split('T')[0]
    };

    const updatedApps = [newApplication, ...applications];
    saveApplicationsToLocalStorage(updatedApps);
  };

  // MNC/HR action: Add a new job
  const handleAddJob = (newJob: Job) => {
    const updatedJobs = [newJob, ...jobs];
    saveJobsToLocalStorage(updatedJobs);
  };

  // MNC/HR action: Update status of job (Open, Filled internally, Filled by Referral) before applicants waste time
  const handleUpdateJobStatus = (jobId: string, status: Job['status']) => {
    const updatedJobs = jobs.map(job => 
      job.id === jobId ? { ...job, status } : job
    );
    saveJobsToLocalStorage(updatedJobs);
  };

  // MNC/HR action: Delete job post
  const handleDeleteJob = (jobId: string) => {
    const updatedJobs = jobs.filter(job => job.id !== jobId);
    saveJobsToLocalStorage(updatedJobs);
    
    // Also cleanup applications for that job
    const updatedApps = applications.filter(app => app.jobId !== jobId);
    saveApplicationsToLocalStorage(updatedApps);
  };

  // Startup recruiter action: Update candidate milestone status
  const handleUpdateApplicationStatus = (appId: string, status: Application['status']) => {
    const updatedApps = applications.map(app => 
      app.id === appId ? { ...app, status } : app
    );
    saveApplicationsToLocalStorage(updatedApps);
  };

  // Startup recruiter action: Schedule interview (automatically shifts status to 'interviewing')
  const handleScheduleInterview = (
    appId: string, 
    date: string, 
    type: Application['interviewType'], 
    link: string,
    notes?: string
  ) => {
    const updatedApps = applications.map(app => 
      app.id === appId 
        ? { 
            ...app, 
            status: 'interviewing' as const, 
            interviewDate: date, 
            interviewType: type, 
            interviewLink: link,
            notes: notes || app.notes
          } 
        : app
    );
    saveApplicationsToLocalStorage(updatedApps);
  };

  // Recruiter action: Delete application record
  const handleDeleteApplication = (appId: string) => {
    const updatedApps = applications.filter(app => app.id !== appId);
    saveApplicationsToLocalStorage(updatedApps);
  };

  // Reset demo simulation back to default pristine sets
  const handleResetData = () => {
    if (window.confirm('Do you want to reset all records back to their initial mock datasets? This is excellent for restarting interactive tests.')) {
      setJobs(INITIAL_JOBS);
      setApplications(INITIAL_APPLICATIONS);
      localStorage.setItem('ethicalport_jobs', JSON.stringify(INITIAL_JOBS));
      localStorage.setItem('ethicalport_applications', JSON.stringify(INITIAL_APPLICATIONS));
    }
  };

  // Helper to count active statistics
  const openCount = jobs.filter(j => j.status === 'open').length;
  const referCount = jobs.filter(j => j.status === 'filled_referral').length;
  const pendingApps = applications.filter(a => a.status === 'applied' || a.status === 'screening').length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-between" id="root-portal-view">
      
      <div>
        {/* Real-time Role Switcher for seamless cross-flow evaluation */}
        <RoleSwitcher currentRole={currentRole} onRoleChange={(role) => setCurrentRole(role)} />

        {/* Global Statistics Bar */}
        <div className="bg-white border-b border-gray-200 py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-y-2 items-center justify-between text-xs text-gray-500">
            <div className="flex items-center space-x-4">
              <span className="flex items-center gap-1.1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                ● {openCount} Actively Open Vacancies
              </span>
              <span className="flex items-center gap-1.1 font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                ● {referCount} Filled via Referral Tracks
              </span>
              <span className="hidden sm:inline-block">
                📋 Recruiter Backlogs: <strong className="text-gray-700">{pendingApps} pending</strong>
              </span>
            </div>
            <div className="text-gray-400 font-mono text-[10px]">
              Compliance Engine: v2.1 (Active)
            </div>
          </div>
        </div>

        {/* Main Display routing */}
        <main className="flex-grow">
          {currentRole === 'seeker' && (
            <JobSeekerDashboard 
              jobs={jobs} 
              applications={applications} 
              onApply={handleApply}
              onResetData={handleResetData}
            />
          )}

          {currentRole === 'mnc_employer' && (
            <MncJobView 
              jobs={jobs} 
              onAddJob={handleAddJob}
              onUpdateJobStatus={handleUpdateJobStatus}
              onDeleteJob={handleDeleteJob}
            />
          )}

          {currentRole === 'startup_employer' && (
            <StartupDashboard 
              applications={applications}
              jobs={jobs}
              onUpdateStatus={handleUpdateApplicationStatus}
              onScheduleInterview={handleScheduleInterview}
              onDeleteApplication={handleDeleteApplication}
            />
          )}
        </main>
      </div>

      {/* Corporate Aesthetic Humble Footer */}
      <footer className="bg-white border-t border-gray-150 py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-sm font-bold text-gray-800 tracking-tight flex items-center justify-center gap-1.5">
            <Briefcase className="w-4 h-4 text-indigo-600" />
            <span>EthicalPort • Real Salaries & Transparent Hiring Funnels</span>
          </p>
          <p className="text-xs text-gray-400 max-w-lg mx-auto leading-relaxed">
            Designed as a zero-cost, static-deployable job directory structure. Copy and paste files directly to GitHub Pages, Netlify, or Vercel and run for free. 
            No cloud-hosted databases, container proxies, or expensive server architectures required.
          </p>
          <div className="flex justify-center space-x-6 text-xs text-gray-400 font-medium pt-2">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-indigo-500" /> Audited requirements</span>
            <span className="flex items-center gap-1"><GitCommit className="w-3.5 h-3.5 text-emerald-500" /> 100% Client-side state</span>
            <span className="flex items-center gap-1"><Heart className="w-3.5 h-3.5 text-red-500" /> Respectful work culture</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
