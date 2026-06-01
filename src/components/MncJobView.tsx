import React, { useState } from 'react';
import { Job } from '../types';
import { 
  Building2, Plus, Info, CheckCircle2, AlertCircle, 
  Trash2, DollarSign, UserCheck, ShieldCheck, HelpCircle, 
  MapPin, Clock, Edit3, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MncJobViewProps {
  jobs: Job[];
  onAddJob: (job: Job) => void;
  onUpdateJobStatus: (id: string, status: Job['status']) => void;
  onDeleteJob: (id: string) => void;
}

export const MncJobView: React.FC<MncJobViewProps> = ({
  jobs,
  onAddJob,
  onUpdateJobStatus,
  onDeleteJob
}) => {
  const mncJobs = jobs.filter(j => j.companyType === 'mnc' || j.companyType === 'private');
  
  // Create Job Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('Google');
  const [salary, setSalary] = useState('₹18,00,000 - ₹22,00,000 / year');
  const [description, setDescription] = useState('');
  const [requirementsText, setRequirementsText] = useState(''); // comma/newline split
  const [location, setLocation] = useState('Bengaluru, Karnataka (Hybrid)');
  const [experienceNeeded, setExperienceNeeded] = useState('3 - 5 Years');
  const [referralContact, setReferralContact] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [status, setStatus] = useState<Job['status']>('open');
  const [errorMessage, setErrorMessage] = useState('');

  const [realisticChecked, setRealisticChecked] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !salary || !description || !requirementsText || !contactEmail) {
      setErrorMessage('Please fill in all mandatory marked (*) fields.');
      return;
    }

    if (!realisticChecked) {
      setErrorMessage('You must review and commit to the "Realistic Requirements Policy" (anti-overwork compliance).');
      return;
    }

    const reqs = requirementsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    if (reqs.length === 0) {
      setErrorMessage('Please add at least one realistic job requirement.');
      return;
    }

    // Auto company initials for logo
    const initial = company.charAt(0).toUpperCase();

    const newJob: Job = {
      id: `mnc-custom-${Date.now()}`,
      title,
      company,
      logo: initial || 'M',
      companyType: 'mnc',
      salary,
      description,
      requirements: reqs,
      status, 
      location,
      experienceNeeded,
      postedDate: new Date().toISOString().split('T')[0],
      referralContact: referralContact || undefined,
      contactEmail
    };

    onAddJob(newJob);
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTitle('');
    setDescription('');
    setRequirementsText('');
    setReferralContact('');
    setContactEmail('');
    setErrorMessage('');
    setRealisticChecked(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Informative HR Banner for MNC compliance */}
      <div className="bg-blue-900 rounded-3xl p-6 sm:p-10 text-white mb-8 shadow-md">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-2 bg-blue-500/20 text-blue-200 px-3 py-1 rounded-full text-xs font-medium border border-blue-500/30 mb-4">
            <ShieldCheck className="w-4 h-4 text-blue-300" />
            <span>MNC Ethical Standard Portal</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight">
            MNC Hiring Desk & Compliance Panel
          </h2>
          <p className="mt-2 text-blue-100 text-sm leading-relaxed">
            Major companies are expected to list precise salary parameters and honest expectations. 
            Importantly, <strong>EthicalPort</strong> enforces active status compliance: users are instantly informed whether a job is actively recruiting externally, or has been successfully fulfilled by an Employee Referral or Internal Promotion. No dangling phantom vacancies allowed.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-blue-950 hover:bg-blue-50 transition font-bold text-xs py-2.5 px-5 rounded-xl inline-flex items-center gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4 text-blue-600" />
              Post Compliant MNC Job
            </button>
          </div>
        </div>
      </div>

      {/* Grid of existing MNC / Enterprise jobs */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Active MNC Portfolios Under Compliance ({mncJobs.length})
          </h3>
          <span className="text-xs text-blue-700 bg-blue-50 px-3 py-1 rounded-full font-semibold border border-blue-100">
            Audit Coverage: 100%
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {mncJobs.map(job => (
            <div 
              key={job.id} 
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between ${
                job.status === 'open' 
                  ? 'border-gray-200 hover:border-blue-400' 
                  : 'border-zinc-200 bg-zinc-50/40 opacity-90'
              }`}
            >
              <div>
                <div className="flex justify-between items-start gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-600 rounded-xl text-white font-extrabold flex items-center justify-center text-base">
                      {job.logo}
                    </div>
                    <div>
                      <h4 className="text-sm font-extrabold text-gray-950">{job.title}</h4>
                      <p className="text-xs text-gray-500 font-bold">{job.company} • {job.location}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full border ${
                    job.status === 'open' 
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                      : job.status === 'filled_referral' 
                      ? 'bg-amber-50 text-amber-700 border-amber-200' 
                      : 'bg-zinc-150 text-zinc-700 border-zinc-250'
                  }`}>
                    {job.status === 'open' ? 'Actively Open' : job.status === 'filled_referral' ? 'Filled by Referral' : 'Filled Internally'}
                  </span>
                </div>

                {/* Salary disclosure */}
                <div className="mt-3.5 bg-gray-50 border border-gray-100 p-2.5 rounded-xl flex items-center justify-between text-xs">
                  <span className="font-semibold text-gray-500">Declared Base Compensation:</span>
                  <span className="font-mono font-bold text-emerald-700 pr-1 flex items-center">
                    <DollarSign className="w-3.5 h-3.5" />
                    {job.salary}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs text-gray-600 mt-3 line-clamp-3">
                  {job.description}
                </p>

                {/* Requirements */}
                <div className="mt-3.5 space-y-1">
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Verified Reasonable Core Skills</p>
                  <ul className="space-y-1 pl-1">
                    {job.requirements.map((req, idx) => (
                      <li key={idx} className="text-[11px] text-gray-700 flex items-start gap-1">
                        <span className="text-blue-500">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Referral details */}
                <div className="mt-4 pt-3.5 border-t border-gray-100 flex flex-col gap-1.5 text-[10px] text-gray-500">
                  <p className="bg-blue-50/50 p-2 rounded-lg text-blue-950 font-medium">
                    🔍 <strong>Referral Track:</strong> {job.referralContact ? job.referralContact : 'None - Only direct HR route is available.'}
                  </p>
                  <p>
                    📧 Contact Person: <span className="text-gray-750 font-bold">{job.contactEmail}</span>
                  </p>
                </div>
              </div>

              {/* Action togglers to simulate status updates */}
              <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Update State</p>
                  <div className="flex bg-gray-100 rounded-lg p-0.5 border border-gray-200">
                    <button
                      onClick={() => onUpdateJobStatus(job.id, 'open')}
                      className={`text-[10px] font-bold px-2 py-1 rounded-md transition ${
                        job.status === 'open' 
                          ? 'bg-white text-emerald-700 shadow-sm' 
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Open
                    </button>
                    <button
                      onClick={() => onUpdateJobStatus(job.id, 'filled_referral')}
                      className={`text-[10px] font-bold px-2 py-1 rounded-md transition ${
                        job.status === 'filled_referral' 
                          ? 'bg-white text-amber-700 shadow-sm' 
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Referral Fill
                    </button>
                    <button
                      onClick={() => onUpdateJobStatus(job.id, 'filled_internal')}
                      className={`text-[10px] font-bold px-2 py-1 rounded-md transition ${
                        job.status === 'filled_internal' 
                          ? 'bg-white text-gray-700 shadow-sm' 
                          : 'text-gray-500 hover:text-gray-900'
                      }`}
                    >
                      Internal Fill
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteJob(job.id)}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50/50 border border-transparent hover:border-red-100 transition duration-150 self-end"
                  title="Remove this posting"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Slide Modal for New MNC listing */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-6 shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-gray-200"
            >
              <div className="flex justify-between items-start pb-4 border-b border-gray-150">
                <div>
                  <h3 className="text-base font-extrabold text-gray-950 flex items-center gap-1.5">
                    <ShieldCheck className="w-5 h-5 text-blue-600" />
                    New Audited MNC Vacancy
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">Submit specific expectations and explicit vacancy details.</p>
                </div>
                <button 
                  onClick={handleCloseModal}
                  className="p-1 text-gray-400 hover:text-gray-700 rounded-lg hover:bg-gray-100 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 mt-4">
                {errorMessage && (
                  <div className="bg-red-50 border border-red-200 p-3 rounded-lg text-xs text-red-700 font-semibold text-left">
                    ⚠️ {errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Job Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Lead Enterprise Architect"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">MNC Corporate Name *</label>
                    <select
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-250 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    >
                      <option value="Google">Google</option>
                      <option value="Tata Consultancy Services">Tata Consultancy Services</option>
                      <option value="Microsoft">Microsoft</option>
                      <option value="Infosys">Infosys</option>
                      <option value="Accenture">Accenture</option>
                      <option value="Cognizant">Cognizant</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Experience Required *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 2 - 5 Years"
                      value={experienceNeeded}
                      onChange={(e) => setExperienceNeeded(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Declared Salary (Annual Range) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ₹12,00,000 - ₹15,00,000 / year"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Location *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Hyderabad (Onsite)"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-700 block">Job Status *</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as Job['status'])}
                      className="w-full bg-gray-50 border border-gray-250 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                    >
                      <option value="open">Active Open</option>
                      <option value="filled_referral">Filled by Referral (Internal Auditing)</option>
                      <option value="filled_internal">Filled Internally (Prior Promotion)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Hiring Desk Contact Person (Referral Name)</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Mishra, Talent Partner"
                    value={referralContact}
                    onChange={(e) => setReferralContact(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                  />
                  <p className="text-[10px] text-gray-400">Enables transparency back to applicants if spot is taken via referrals</p>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Contact / Auditing Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. hr@google.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Job Description (No Hyperbole) *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="What are the actual day-to-day duties? e.g. Maintain core Java SpringBoot modules, collaborate in standard shifts..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-700 block">Genuine Minimal Skills (One skill per line) *</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="e.g. Core Java 17&#10;Spring Boot&#10;Relational DB Basics"
                    value={requirementsText}
                    onChange={(e) => setRequirementsText(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 text-xs focus:ring-2 focus:ring-blue-150 focus:outline-none focus:border-blue-650 transition"
                  />
                  <p className="text-[10px] text-gray-400">Do NOT add unneeded technologies simply to filter out applicants. Focus on core daily tooling.</p>
                </div>

                {/* Audit declaration checkbox */}
                <div className="bg-blue-50/70 rounded-xl p-3 border border-blue-100 flex items-start space-x-2.5">
                  <input
                    type="checkbox"
                    id="realistic-checker"
                    checked={realisticChecked}
                    onChange={(e) => setRealisticChecked(e.target.checked)}
                    className="mt-1 h-4 .w-4 text-blue-600 focus:ring-blue-500 rounded border-gray-300"
                  />
                  <label htmlFor="realistic-checker" className="text-[11px] font-semibold text-blue-950 leading-relaxed cursor-pointer select-none">
                    I state that these requirements are realistic minimum skills directly aligned with this function. No over-specifying background experience. I understand salary parameters will be published transparently.
                  </label>
                </div>

                <div className="flex justify-end space-x-3 pt-3 border-t border-gray-150">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="text-xs text-gray-500 hover:text-gray-800 font-medium py-2 px-4 rounded-xl border border-gray-205 hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-2 px-5 rounded-xl transition shadow"
                  >
                    Submit Audit-Protected Job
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
