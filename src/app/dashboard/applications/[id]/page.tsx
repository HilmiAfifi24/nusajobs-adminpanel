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
  Download,
  Loader2,
  CheckCircle2,
  XCircle,
  Clock,
  AlertCircle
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
        job_application: {
          ...application.job_application,
          status: newStatus,
        },
      });
    } catch (err: any) {
      alert(err.message || 'Failed to update status');
    } finally {
      setUpdating(false);
    }
  };

  // Safe date formatter helper
  const formatSafeDate = (dateString: string | undefined, formatStr: string): string => {
    if (!dateString) return 'N/A';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? 'N/A' : format(date, formatStr);
    } catch {
      return 'N/A';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-12 max-w-md w-full text-center shadow-xl">
          <Loader2 className="w-12 h-12 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading application details...</p>
        </div>
      </div>
    );
  }

  if (error || !application) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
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

  const currentStatusConfig = statusConfig[application.job_application.status as keyof typeof statusConfig] || statusConfig.applied;
  const StatusIcon = currentStatusConfig?.icon || FileText;

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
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
          <div className={`bg-linear-to-r ${currentStatusConfig.bgGradient} p-8 text-white`}>
            <div className="flex items-center gap-4 mb-4">
              {application.candidate.image_url ? (
                <img 
                  src={application.candidate.image_url} 
                  alt={application.candidate.full_name}
                  className="w-16 h-16 rounded-xl object-cover border-4 border-white/30"
                />
              ) : (
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <User className="w-8 h-8" />
                </div>
              )}
              <div>
                <h1 className="text-3xl font-bold">{application.candidate.full_name || 'Candidate'}</h1>
                <p className="text-white/80">{application.candidate.location || 'Location not provided'}</p>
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
                  {application.candidate.phone && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Phone</p>
                        <p className="font-medium text-gray-900">{application.candidate.phone}</p>
                      </div>
                    </div>
                  )}
                  {application.candidate.location && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Location</p>
                        <p className="font-medium text-gray-900">{application.candidate.location}</p>
                      </div>
                    </div>
                  )}
                  {application.candidate.birth_date && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Date of Birth</p>
                        <p className="font-medium text-gray-900">
                          {formatSafeDate(application.candidate.birth_date, 'MMMM dd, yyyy')}
                        </p>
                      </div>
                    </div>
                  )}
                  {application.candidate.gender && (
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <User className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Gender</p>
                        <p className="font-medium text-gray-900 capitalize">{application.candidate.gender}</p>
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
                        {formatSafeDate(application.candidate.created_at, 'MMMM dd, yyyy')}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CV Summary */}
            {application.candidate_cv.llm_summary && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6 text-indigo-600" />
                  CV Summary
                </h2>
                <div className="bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl p-6">
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{application.candidate_cv.llm_summary}</p>
                  </div>
                  {application.candidate_cv.file_url && (
                    <div className="mt-4 pt-4 border-t border-blue-200">
                      <a
                        href={application.candidate_cv.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span>Download Full CV</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Application Details */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-indigo-600" />
                Application Info
              </h2>
              <div className="bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 space-y-3">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Applied Date</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatSafeDate(application.job_application.applied_at, 'MMMM dd, yyyy HH:mm')}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Application ID</p>
                    <p className="text-lg font-mono text-gray-900">{application.job_application.id.slice(0, 13)}...</p>
                  </div>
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
                      {formatSafeDate(application.job_application.applied_at, 'EEEE, MMMM dd, yyyy - hh:mm a')}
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
                  const isCurrent = application.job_application.status === status;
                  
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
