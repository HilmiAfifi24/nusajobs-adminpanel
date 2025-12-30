'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { DashboardHeader } from '@/src/components/dashboard/DashboardHeader';
import { GetAllJobsUseCase } from '@/src/core/application/use-cases/GetAllJobsUseCase';
import { Job } from '@/src/core/domain/entities/JobManagement';
import { ApplicationsList } from '@/src/components/dashboard/ApplicationsList';
import { 
  Briefcase, 
  ArrowLeft, 
  Loader2,
  Search,
  Building2,
  Calendar
} from 'lucide-react';
import { format } from 'date-fns';

export default function ViewApplicationsPage() {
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
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">View Applications</h1>
                  <p className="text-gray-600">Review candidate applications for your job postings</p>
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
                  className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Jobs List */}
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-12 h-12 animate-spin text-indigo-600" />
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-300">
                <Briefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Jobs Found</h3>
                <p className="text-gray-600">
                  {searchQuery ? 'Try adjusting your search' : 'No job postings available yet'}
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJob(job)}
                    className="bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-xl transition-all duration-200 cursor-pointer group overflow-hidden"
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                            {job.title}
                          </h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                            <Building2 className="w-4 h-4" />
                            <span>{job.company_name || 'Company'}</span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          job.status === 'open' 
                            ? 'bg-green-100 text-green-700 border border-green-200' 
                            : 'bg-gray-100 text-gray-700 border border-gray-200'
                        }`}>
                          {job.status}
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className={`px-3 py-1 rounded-lg text-xs font-medium ${
                          job.status === 'open' 
                            ? 'bg-green-50 text-green-700' 
                            : job.status === 'closed'
                            ? 'bg-red-50 text-red-700'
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

                      <p className="text-sm text-gray-600 line-clamp-2 mb-4">
                        {job.description}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>Posted {format(new Date(job.created_at), 'MMM dd, yyyy')}</span>
                        </div>
                        <button className="text-indigo-600 font-medium text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                          View Applications
                          <ArrowLeft className="w-4 h-4 rotate-180" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          <ApplicationsList
            jobId={selectedJob.id}
            jobTitle={selectedJob.title}
          />
        )}
      </main>
    </div>
  );
}
