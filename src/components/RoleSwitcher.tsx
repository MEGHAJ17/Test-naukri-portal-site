import React from 'react';
import { UserRole } from '../types';
import { Briefcase, Building, ShieldCheck, HelpCircle } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ currentRole, onRoleChange }) => {
  return (
    <div id="role-switcher-container" className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-4 space-y-3 md:space-y-0">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-600 rounded-xl text-white">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                EthicalPort <span className="text-xs bg-indigo-50 text-indigo-700 font-medium px-2 py-0.5 rounded-full border border-indigo-100">Realistic & Transparent</span>
              </h1>
              <p className="text-xs text-gray-500">Fair requirement matching & Startup hiring workflows</p>
            </div>
          </div>

          {/* Persona Switchers for Easy Testing */}
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-xs font-semibold text-gray-400 mr-2 uppercase tracking-wider block sm:inline">
              Testing Persona:
            </span>
            
            <button
              id="role-btn-seeker"
              onClick={() => onRoleChange('seeker')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                currentRole === 'seeker'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Job Seeker</span>
            </button>

            <button
              id="role-btn-mnc"
              onClick={() => onRoleChange('mnc_employer')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                currentRole === 'mnc_employer'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>MNC HR (Google, TCS)</span>
            </button>

            <button
              id="role-btn-startup"
              onClick={() => onRoleChange('startup_employer')}
              className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                currentRole === 'startup_employer'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-gray-50 hover:bg-gray-100 text-gray-700 border border-gray-200'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Startup Recruiting Dashboard</span>
            </button>
          </div>

        </div>
      </div>

      {/* Helpful banner explaining the system design details to fulfill features */}
      <div className="bg-indigo-50/70 border-t border-indigo-100/50 py-2 px-4 text-center">
        <p className="text-xs text-indigo-950 flex items-center justify-center gap-1.5 flex-wrap">
          <HelpCircle className="w-4 h-4 text-indigo-500 flex-shrink-0" />
          <span>Need to test specific features? Click between role buttons to experience live application syncing and real-time state changes!</span>
        </p>
      </div>
    </div>
  );
};
