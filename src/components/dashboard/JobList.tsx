'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Job } from '@/src/core/domain/entities/JobManagement';
import { JobTable } from './JobTable';
import { ViewJobDetailsModal } from './ViewJobDetailsModal';
import { UpdateJobStatusDialog } from './UpdateJobStatusDialog';
import { DeleteJobDialog } from './DeleteJobDialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { 
  Briefcase, 
  Search, 
  CheckCircle2, 
  XCircle,
  FileText,
  Filter,
  RefreshCw 
} from 'lucide-react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/src/components/ui/select';
import { container } from '@/src/infrastructure/di/container';

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  gradient: string;
  iconBg: string;
}

function StatsCard({ title, value, icon, gradient, iconBg }: StatsCardProps) {
  return (
    <div className={`relative overflow-hidden rounded-2xl ${gradient} p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}>
      <div className="relative z-10">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/90 text-sm font-medium mb-2">{title}</p>
            <p className="text-4xl font-bold mb-1">{value.toLocaleString()}</p>
          </div>
          <div className={`p-3 rounded-xl ${iconBg} backdrop-blur-sm`}>
            {icon}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
      <div className="absolute -top-4 -left-4 w-24 h-24 bg-white/10 rounded-full blur-2xl" />
    </div>
  );
}

export function JobList() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalJobs, setTotalJobs] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [error, setError] = useState<string | null>(null);
  const pageSize = 10;

  // Modal states
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isStatusDialogOpen, setIsStatusDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchJobs = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const getJobsUseCase = container.getJobsManagementUseCase;
      const result = await getJobsUseCase.execute(currentPage, pageSize);
      
      // Apply client-side filtering
      let filteredJobs = result.data;
      
      if (searchTerm) {
        filteredJobs = filteredJobs.filter((job: Job) =>
          job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          job.company_name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
      }

      if (statusFilter !== 'all') {
        filteredJobs = filteredJobs.filter(
          (job: Job) => job.status === statusFilter
        );
      }

      setJobs(filteredJobs);
      setTotalJobs(result.total);
    } catch (error: any) {
      console.error('Error fetching jobs:', error);
      setError(error.message || 'Failed to fetch jobs');
      setJobs([]);
      setTotalJobs(0);
    } finally {
      setIsLoading(false);
    }
  }, [currentPage, pageSize, searchTerm, statusFilter]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleRefresh = () => {
    fetchJobs();
  };

  const handleViewDetails = (job: Job) => {
    setSelectedJob(job);
    setIsViewModalOpen(true);
  };

  const handleUpdateStatus = (job: Job) => {
    setSelectedJob(job);
    setIsStatusDialogOpen(true);
  };

  const handleDelete = (job: Job) => {
    setSelectedJob(job);
    setIsDeleteDialogOpen(true);
  };

  const handleStatusConfirm = async (newStatus: 'open' | 'closed' | 'draft') => {
    if (!selectedJob) return;

    setIsUpdating(true);
    try {
      const repository = container.jobManagementRepository;
      await repository.updateJobStatus(selectedJob.id, newStatus);
      
      setIsStatusDialogOpen(false);
      setSelectedJob(null);
      fetchJobs();
    } catch (err: any) {
      console.error('Error updating job status:', err);
      setError(err.message || 'Failed to update job status');
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!selectedJob) return;

    setIsUpdating(true);
    try {
      const repository = container.jobManagementRepository;
      await repository.deleteJob(selectedJob.id);
      
      setIsDeleteDialogOpen(false);
      setSelectedJob(null);
      fetchJobs();
    } catch (err: any) {
      console.error('Error deleting job:', err);
      setError(err.message || 'Failed to delete job');
    } finally {
      setIsUpdating(false);
    }
  };

  const totalPages = Math.ceil(totalJobs / pageSize);
  
  // Calculate stats
  const openJobs = jobs.filter(j => j.status === 'open').length;
  const closedJobs = jobs.filter(j => j.status === 'closed').length;
  const draftJobs = jobs.filter(j => j.status === 'draft').length;

  return (
    <div className="space-y-8 p-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-linear-to-r from-gray-900 via-gray-800 to-gray-700 bg-clip-text text-transparent mb-2">
            Job Management
          </h1>
          <p className="text-gray-600">Monitor and moderate all job postings</p>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
          <div className="shrink-0 mt-0.5">
            <svg className="h-5 w-5 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-semibold text-red-800 mb-1">Error Loading Jobs</h3>
            <p className="text-sm text-red-700">{error}</p>
            {error.includes('Python backend') && (
              <p className="text-xs text-red-600 mt-2">
                Make sure the Python backend is running with: <code className="bg-red-100 px-2 py-0.5 rounded">uvicorn app.main:app --reload</code>
              </p>
            )}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="shrink-0 border-red-200 hover:bg-red-100"
          >
            Try Again
          </Button>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatsCard
          title="Total Jobs"
          value={totalJobs}
          icon={<Briefcase className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500"
          iconBg="bg-white/20"
        />
        <StatsCard
          title="Open Positions"
          value={openJobs}
          icon={<CheckCircle2 className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-green-600 via-green-500 to-emerald-500"
          iconBg="bg-white/20"
        />
        <StatsCard
          title="Closed"
          value={closedJobs}
          icon={<XCircle className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-red-600 via-red-500 to-rose-500"
          iconBg="bg-white/20"
        />
        <StatsCard
          title="Drafts"
          value={draftJobs}
          icon={<FileText className="h-6 w-6" />}
          gradient="bg-gradient-to-br from-gray-600 via-gray-500 to-slate-500"
          iconBg="bg-white/20"
        />
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search by job title, description, or company..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-12 h-12 text-base border-gray-200 focus:border-blue-500 focus:ring-blue-500"
            />
          </div>

          {/* Status Filter */}
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full lg:w-50 h-12 border-gray-200">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="open">Open</SelectItem>
              <SelectItem value="closed">Closed</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
            </SelectContent>
          </Select>

          {/* Refresh Button */}
          <Button
            variant="outline"
            size="lg"
            onClick={handleRefresh}
            disabled={isLoading}
            className="h-12 border-gray-200 hover:bg-gray-50"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </div>

      {/* Job Table */}
      <JobTable 
        jobs={jobs} 
        isLoading={isLoading}
        onViewDetails={handleViewDetails}
        onUpdateStatus={handleUpdateStatus}
        onDelete={handleDelete}
      />

      {/* Pagination */}
      {!isLoading && jobs.length > 0 && (
        <div className="flex items-center justify-between bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>
              Showing <span className="font-semibold text-gray-900">{(currentPage - 1) * pageSize + 1}</span> to{' '}
              <span className="font-semibold text-gray-900">
                {Math.min(currentPage * pageSize, totalJobs)}
              </span>{' '}
              of <span className="font-semibold text-gray-900">{totalJobs}</span> jobs
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1 || isLoading}
              className="border-gray-200"
            >
              Previous
            </Button>
            {[...Array(Math.min(5, totalPages))].map((_, i) => {
              const pageNumber = i + 1;
              return (
                <Button
                  key={pageNumber}
                  variant={currentPage === pageNumber ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setCurrentPage(pageNumber)}
                  disabled={isLoading}
                  className={
                    currentPage === pageNumber
                      ? 'bg-linear-to-r from-blue-600 to-cyan-600'
                      : 'border-gray-200'
                  }
                >
                  {pageNumber}
                </Button>
              );
            })}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || isLoading}
              className="border-gray-200"
            >
              Next
            </Button>
          </div>
        </div>
      )}

      {/* Modals */}
      {selectedJob && (
        <>
          <ViewJobDetailsModal
            isOpen={isViewModalOpen}
            onClose={() => {
              setIsViewModalOpen(false);
              setSelectedJob(null);
            }}
            jobId={selectedJob.id}
            companyId={selectedJob.company_id}
          />

          <UpdateJobStatusDialog
            isOpen={isStatusDialogOpen}
            onClose={() => {
              setIsStatusDialogOpen(false);
              setSelectedJob(null);
            }}
            onConfirm={handleStatusConfirm}
            jobTitle={selectedJob.title}
            currentStatus={selectedJob.status}
            isLoading={isUpdating}
          />

          <DeleteJobDialog
            isOpen={isDeleteDialogOpen}
            onClose={() => {
              setIsDeleteDialogOpen(false);
              setSelectedJob(null);
            }}
            onConfirm={handleDeleteConfirm}
            jobTitle={selectedJob.title}
            isLoading={isUpdating}
          />
        </>
      )}
    </div>
  );
}
