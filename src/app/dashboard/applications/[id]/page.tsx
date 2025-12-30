'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GetApplicationDetailUseCase } from '@/src/core/application/use-cases/GetApplicationDetailUseCase';
import { UpdateApplicationStatusUseCase } from '@/src/core/application/use-cases/UpdateApplicationStatusUseCase';
import { JobApplicationDetail, ApplicationStatus } from '@/src/core/domain/entities/JobApplication';
import { 
  ArrowLeft,
  User,
  Phone,
  MapPin,
  Calendar,
  FileText,
  Briefcase,
  Download,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle,
  Linkedin,
  Github,
  Globe
} from 'lucide-react';
import { format } from 'date-fns';

const statusConfig = {
  applied: {
    label: 'Applied',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    icon: FileText,
    bgGradient: 'from-blue-500 to-cyan-500',
  },
  screened: {
    label: 'Screened',
    color: 'bg-purple-100 text-purple-700 border-purple-200',
    icon: Clock,
    bgGradient: 'from-purple-500 to-pink-500',
  },
  shortlisted: {
    label: 'Shortlisted',
    color: 'bg-green-100 text-green-700 border-green-200',
    icon: CheckCircle2,
    bgGradient: 'from-green-500 to-emerald-500',
  },
  rejected: {
    label: 'Rejected',
    color: 'bg-red-100 text-red-700 border-red-200',
    icon: XCircle,
    bgGradient: 'from-red-500 to-pink-500',
  },
};

export default function ApplicationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [application, setApplication] = useState<JobApplicationDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    loadApplicationDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadApplicationDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      const useCase = new GetApplicationDetailUseCase();
      const data = await useCase.execute(id);
      setApplication(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load application details');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: ApplicationStatus) => {
    if (!application) return;

    try {
      setUpdating(true);
      const useCase = new UpdateApplicationStatusUseCase();
      await useCase.execute(id, newStatus);
      
      // Update local state
      setApplication({
        ...application,
        status: newStatus,
      });
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-12 max-w-md w-full text-center shadow-xl">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading application details...</p>
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center space-y-4 shadow-xl">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8 text-red-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">Error</h3>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => router.back()}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const currentStatusConfig = statusConfig[application.status as keyof typeof statusConfig];
  const StatusIcon = currentStatusConfig.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Back Button */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg hover:bg-gray-50 transition-colors shadow-sm border border-gray-200"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Applications</span>
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Header */}
          <div className={`bg-gradient-to-r ${currentStatusConfig.bgGradient} p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                <User className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">{application.candidate_data.full_name}</h1>
                <p className="text-white/80">{application.candidate_data.email}</p>
              </div>
            </div>
            <div className={`inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg ${currentStatusConfig.color}`}>
              <StatusIcon className="w-5 h-5" />
              <span className="font-semibold">{currentStatusConfig.label}</span>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Candidate Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <User className="w-6 h-6 text-indigo-600" />
                Candidate Information
              </h2>
              <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  {application.candidate_data.phone && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="font-medium text-gray-900">{application.candidate_data.phone}</p>
                      </div>
                    </div>
                  )}
                  {application.candidate_data.location && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-medium text-gray-900">{application.candidate_data.location}</p>
                      </div>
                    </div>
                  )}
                  {application.candidate_data.date_of_birth && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date of Birth</p>
                        <p className="font-medium text-gray-900">
                          {(() => {
                            try {
                              const date = new Date(application.candidate_data.date_of_birth);
                              return isNaN(date.getTime()) ? application.candidate_data.date_of_birth : format(date, 'MMMM dd, yyyy');
                            } catch {
                              return application.candidate_data.date_of_birth;
                            }
                          })()}
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Member Since</p>
                      <p className="font-medium text-gray-900">
                        {(() => {
                          try {
                            const date = new Date(application.candidate_data.created_at);
                            return isNaN(date.getTime()) ? 'N/A' : format(date, 'MMMM dd, yyyy');
                          } catch {
                            return 'N/A';
                          }
                        })()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                {(application.candidate_data.linkedin_url || application.candidate_data.github_url || application.candidate_data.portfolio_url) && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-3">Social Links</p>
                    <div className="flex flex-wrap gap-3">
                      {application.candidate_data.linkedin_url && (
                        <a
                          href={application.candidate_data.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                          <span className="text-sm font-medium">LinkedIn</span>
                        </a>
                      )}
                      {application.candidate_data.github_url && (
                        <a
                          href={application.candidate_data.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors"
                        >
                          <Github className="w-4 h-4" />
                          <span className="text-sm font-medium">GitHub</span>
                        </a>
                      )}
                      {application.candidate_data.portfolio_url && (
                        <a
                          href={application.candidate_data.portfolio_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 transition-colors"
                        >
                          <Globe className="w-4 h-4" />
                          <span className="text-sm font-medium">Portfolio</span>
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {/* Bio */}
                {application.candidate_data.bio && (
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-2">Bio</p>
                    <p className="text-gray-600 leading-relaxed">{application.candidate_data.bio}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Job Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-6 h-6 text-indigo-600" />
                Job Details
              </h2>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 space-y-3">
                <h3 className="text-2xl font-bold text-gray-900">{application.job_data.title}</h3>
                <div className="flex flex-wrap gap-3">
                  <span className="px-3 py-1 bg-white rounded-lg text-sm font-medium text-indigo-600 border border-indigo-200">
                    {application.job_data.job_type}
                  </span>
                  <span className="px-3 py-1 bg-white rounded-lg text-sm font-medium text-purple-600 border border-purple-200">
                    {application.job_data.job_field}
                  </span>
                  <span className="px-3 py-1 bg-white rounded-lg text-sm font-medium text-gray-600 border border-gray-200 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {application.job_data.location}
                  </span>
                </div>
                <p className="text-gray-700 leading-relaxed pt-2">{application.job_data.description}</p>
              </div>
            </div>

            {/* CV Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FileText className="w-6 h-6 text-indigo-600" />
                Submitted CV
              </h2>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center">
                      <FileText className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">{application.cv_data.original_filename}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span>{(application.cv_data.file_size / 1024 / 1024).toFixed(2)} MB</span>
                        <span>•</span>
                        <span>
                          Uploaded {(() => {
                            try {
                              const date = new Date(application.cv_data.uploaded_at);
                              return isNaN(date.getTime()) ? 'N/A' : format(date, 'MMM dd, yyyy');
                            } catch {
                              return 'N/A';
                            }
                          })()}
                        </span>
                        {application.cv_data.is_primary && (
                          <>
                            <span>•</span>
                            <span className="text-indigo-600 font-medium">Primary CV</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  <a
                    href={application.cv_data.file_path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all shadow-md hover:shadow-lg"
                  >
                    <Download className="w-4 h-4" />
                    <span className="font-medium">Download</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Application Timeline */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-indigo-600" />
                Application Timeline
              </h2>
              <div className="bg-gray-50 rounded-xl p-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Application Submitted</p>
                    <p className="text-sm text-gray-600">
                      {(() => {
                        try {
                          const date = new Date(application.applied_at);
                          return isNaN(date.getTime()) ? 'N/A' : format(date, 'EEEE, MMMM dd, yyyy - hh:mm a');
                        } catch {
                          return 'N/A';
                        }
                      })()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Update Actions */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Update Application Status</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {Object.entries(statusConfig).map(([status, config]) => {
                  const Icon = config.icon;
                  const isCurrent = application.status === status;
                  
                  return (
                    <button
                      key={status}
                      onClick={() => !isCurrent && handleStatusUpdate(status as ApplicationStatus)}
                      disabled={isCurrent || updating}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        isCurrent
                          ? config.color + ' cursor-default'
                          : 'border-gray-200 hover:border-indigo-300 hover:shadow-md bg-white'
                      } ${updating ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <Icon className={`w-6 h-6 mx-auto mb-2 ${isCurrent ? '' : 'text-gray-400'}`} />
                      <p className="font-medium text-sm">{config.label}</p>
                      {isCurrent && <p className="text-xs mt-1 opacity-75">Current</p>}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
