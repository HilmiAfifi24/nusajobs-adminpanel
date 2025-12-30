'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { DashboardHeader } from '@/src/components/dashboard/DashboardHeader';
import { GetAllJobsUseCase } from '@/src/core/application/use-cases/GetAllJobsUseCase';
import { Job } from '@/src/core/domain/entities/JobManagement';
import { ManageCandidates } from '@/src/components/dashboard/ManageCandidates';
import { 
  Users, 
  ArrowLeft, 
  Loader2,
  Search,
  Building2,
  Brain,
  Sparkles
} from 'lucide-react';

export default function ManageCandidatesPage() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, router]);

  const loadJobs = useCallback(async () => {
    try {
      setLoading(true);
      const useCase = new GetAllJobsUseCase();
      const result = await useCase.execute(1, 100);
      
      // Filter jobs based on user role
      let filteredData = result.data;
      
      // If user is recruiter, only show jobs from their company
      if (user?.role === 'recruiter' && user?.company_id) {
        filteredData = result.data.filter(job => job.company_id === user.company_id);
      }
      
      // Show all jobs (open and closed) for candidate management
      setJobs(filteredData);
    } catch (error) {
      console.error('Error loading jobs:', error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      loadJobs();
    }
  }, [user, loadJobs]);

  const filteredJobs = jobs.filter(job => 
    job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (job.description && job.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
    (job.company_name && job.company_name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="text-center space-y-4">
          <Loader2 className="w-16 h-16 animate-spin text-indigo-600 mx-auto" />
          <p className="text-gray-600 font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <DashboardHeader 
        userEmail={user.email} 
        userRole={user.role} 
        onLogout={() => router.push('/login')} 
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <button
          onClick={() => selectedJob ? setSelectedJob(null) : router.push('/dashboard')}
          className="flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-medium mb-6 group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to {selectedJob ? 'Jobs' : 'Dashboard'}</span>
        </button>

        {!selectedJob ? (
          <>
            {/* Page Header */}
            <div className="bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 rounded-2xl shadow-lg p-8 mb-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24" />
              
              <div className="relative">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <Brain className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-4xl font-bold">Manage Candidates</h1>
                      <Sparkles className="w-6 h-6 text-yellow-300" />
                    </div>
                    <p className="text-indigo-100 text-lg">AI-powered candidate screening and ranking</p>
                  </div>
                </div>

                {/* Search */}
                <div className="relative mt-6">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search jobs by title, location, or field..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border-0 rounded-xl text-gray-900 focus:ring-2 focus:ring-white/50"
                  />
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8 flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">AI Screening Results</h3>
                <p className="text-sm text-blue-700">
                  Select a job to view AI-powered candidate rankings and match scores. Our AI analyzes candidate profiles and CVs to provide intelligent recommendations.
                </p>
              </div>
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-300">
                <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Jobs</h3>
                <p className="text-gray-600">
                  {searchQuery ? 'Try adjusting your search' : 'Post a job to start managing candidates'}
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="bg-white rounded-xl border-2 border-gray-200 hover:border-indigo-400 hover:shadow-2xl transition-all duration-300 cursor-pointer group overflow-hidden"
                  >
                    <div className="h-2 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500" />
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors line-clamp-2">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                            <Building2 className="w-4 h-4" />
                            <span>{job.company_name || 'Company'}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          job.status === 'open' 
                            ? 'bg-green-50 text-green-700' 
                            : 'bg-gray-50 text-gray-700'
                        }`}>
                          {job.status}
                        </span>
                        {job.company_name && (
                          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium">
                            {job.company_name}
                          </span>
                        )}
                      </div>

                      <div className="pt-4 border-t border-gray-200">
                        <button className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 group-hover:shadow-lg transition-all">
                          <Brain className="w-5 h-5" />
                          <span>View AI Rankings</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <ManageCandidates
            jobId={selectedJob.id}
            jobTitle={selectedJob.title}
          />
        )}
      </main>
    </div>
  );
}
