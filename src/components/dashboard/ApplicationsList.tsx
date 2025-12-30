'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GetApplicationsForJobUseCase } from '@/src/core/application/use-cases/GetApplicationsForJobUseCase';
import { JobApplication } from '@/src/core/domain/entities/JobApplication';
import { 
  FileText, 
  User, 
  Calendar, 
  ChevronRight, 
  Filter,
  Loader2,
  AlertCircle,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { format } from 'date-fns';

interface ApplicationsListProps {
  jobId: string;
  jobTitle: string;
}

const statusConfig = {
  applied: {
    label: 'Applied',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: FileText,
  },
  screened: {
    label: 'Screened',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: Clock,
  },
  shortlisted: {
    label: 'Shortlisted',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: CheckCircle2,
  },
  rejected: {
    label: 'Rejected',
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: XCircle,
  },
};

export function ApplicationsList({ jobId, jobTitle }: ApplicationsListProps) {
  const router = useRouter();
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    loadApplications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const loadApplications = async () => {
    try {
      setLoading(true);
      setError(null);
      const useCase = new GetApplicationsForJobUseCase();
      const data = await useCase.execute(jobId, 0, 100);
      setApplications(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  const filteredApplications = applications.filter(app => {
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesStatus;
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto" />
          <p className="text-gray-600">Loading applications...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Error Loading Applications</h3>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={loadApplications}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-linear-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">{jobTitle}</h2>
            <p className="text-indigo-100">
              {filteredApplications.length} {filteredApplications.length === 1 ? 'Application' : 'Applications'}
            </p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-6 py-4">
            <div className="text-4xl font-bold">{filteredApplications.length}</div>
            <div className="text-sm text-indigo-100">Total</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter by Status:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                statusFilter === 'all'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({applications.length})
            </button>
            {Object.entries(statusConfig).map(([status, config]) => {
              const count = applications.filter(app => app.status === status).length;
              return (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    statusFilter === status
                      ? config.color + ' shadow-md border'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {config.label} ({count})
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Applications List */}
      {filteredApplications.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Applications Found</h3>
          <p className="text-gray-600">
            {statusFilter !== 'all' 
              ? `No applications with status "${statusConfig[statusFilter as keyof typeof statusConfig]?.label}"`
              : 'This job has no applications yet'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredApplications.map((application) => {
            const config = statusConfig[application.status as keyof typeof statusConfig];
            const StatusIcon = config.icon;

            return (
              <div
                key={application.id}
                onClick={() => router.push(`/dashboard/applications/${application.id}`)}
                className="bg-white rounded-xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all duration-200 cursor-pointer group"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          {application.candidate?.image_url ? (
                            <img 
                              src={application.candidate.image_url} 
                              alt={application.candidate.full_name || 'Candidate'}
                              className="w-12 h-12 rounded-xl object-cover border-2 border-indigo-100"
                            />
                          ) : (
                            <div className="w-12 h-12 bg-linear-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                              <User className="w-6 h-6 text-white" />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Candidate</p>
                          <p className="font-semibold text-gray-900">
                            {application.candidate?.full_name || `ID: ${application.candidate_id.slice(0, 8)}...`}
                          </p>
                          {application.candidate?.location && (
                            <p className="text-xs text-gray-500">{application.candidate.location}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>Applied {(() => {
                            try {
                              const date = new Date(application.applied_at);
                              return isNaN(date.getTime()) ? 'N/A' : format(date, 'MMM dd, yyyy');
                            } catch {
                              return 'N/A';
                            }
                          })()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4" />
                          <span>CV ID: {application.cv_id.slice(0, 8)}...</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${config.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="font-medium">{config.label}</span>
                      </div>
                      <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
