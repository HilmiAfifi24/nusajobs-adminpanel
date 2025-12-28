'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/src/components/ui/dialog';
import { Job } from '@/src/core/domain/entities/JobManagement';
import { Badge } from '@/src/components/ui/badge';
import { 
  Briefcase, 
  Building2, 
  Calendar,
  Users,
  Loader2,
  CheckCircle2,
  XCircle,
  FileText
} from 'lucide-react';
import { container } from '@/src/infrastructure/di/container';

interface ViewJobDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  jobId: string;
  companyId: string;
}

export function ViewJobDetailsModal({ isOpen, onClose, jobId }: ViewJobDetailsModalProps) {
  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJobDetails = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const repository = container.jobManagementRepository;
      const data = await repository.getJobById(jobId);
      setJob(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch job details');
    } finally {
      setIsLoading(false);
    }
  }, [jobId]);

  useEffect(() => {
    if (isOpen && jobId) {
      fetchJobDetails();
    }
  }, [isOpen, jobId, fetchJobDetails]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-green-200';
      case 'closed':
        return 'bg-gradient-to-r from-red-50 to-rose-50 text-red-700 border-red-200';
      case 'draft':
        return 'bg-gradient-to-r from-gray-50 to-slate-50 text-gray-700 border-gray-200';
      default:
        return 'bg-gradient-to-r from-blue-50 to-cyan-50 text-blue-700 border-blue-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <CheckCircle2 className="h-5 w-5" />;
      case 'closed':
        return <XCircle className="h-5 w-5" />;
      default:
        return <FileText className="h-5 w-5" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <Briefcase className="h-6 w-6 text-blue-600" />
            Job Details
          </DialogTitle>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {job && !isLoading && (
          <div className="space-y-6">
            {/* Header */}
            <div className="p-6 bg-linear-to-br from-blue-50 to-cyan-50 rounded-xl">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-900">{job.title}</h3>
                <Badge 
                  variant="outline" 
                  className={`${getStatusColor(job.status)} font-medium px-3 py-1`}
                >
                  <span className="flex items-center gap-1.5">
                    {getStatusIcon(job.status)}
                    <span className="capitalize">{job.status}</span>
                  </span>
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600">
                <Building2 className="h-5 w-5" />
                <span className="font-semibold">{job.company_name || 'Unknown Company'}</span>
              </div>
            </div>

            {/* Job Information */}
            <div className="grid grid-cols-2 gap-4">
              {/* Top K Candidates */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <Users className="h-4 w-4" />
                  <span>Top Candidates</span>
                </div>
                <p className="text-gray-900 font-semibold text-xl">{job.top_k}</p>
              </div>

              {/* Posted Date */}
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                  <Calendar className="h-4 w-4" />
                  <span>Posted On</span>
                </div>
                <p className="text-gray-900 font-semibold">{formatDate(job.created_at)}</p>
              </div>

              {/* Closed Date */}
              {job.closed_at && (
                <div className="col-span-2 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-1">
                    <Calendar className="h-4 w-4" />
                    <span>Closed On</span>
                  </div>
                  <p className="text-gray-900 font-semibold">{formatDate(job.closed_at)}</p>
                </div>
              )}
            </div>

            {/* Description */}
            <div>
              <h4 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Job Description
              </h4>
              <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{job.description}</p>
              </div>
            </div>

            {/* IDs (for admin reference) */}
            <div className="pt-4 border-t">
              <h4 className="text-xs font-semibold text-gray-500 mb-2">Reference IDs</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-gray-500">Job ID:</span>
                  <span className="ml-2 text-gray-700 font-mono">{job.id}</span>
                </div>
                <div>
                  <span className="text-gray-500">Company ID:</span>
                  <span className="ml-2 text-gray-700 font-mono">{job.company_id}</span>
                </div>
                <div>
                  <span className="text-gray-500">Recruiter ID:</span>
                  <span className="ml-2 text-gray-700 font-mono">{job.recruiter_id}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
