'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { container } from '@/src/infrastructure/di/container';
import { Job } from '@/src/core/domain/entities/Job';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Badge } from '@/src/components/ui/badge';
import { Skeleton } from '@/src/components/ui/skeleton';
import { 
  ArrowLeft, 
  Briefcase, 
  Calendar, 
  Users, 
  Clock,
  Building2,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/src/components/ui/alert-dialog";

export default function JobDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params.id as string;
  const { user } = useAuth();

  const [job, setJob] = useState<Job | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    if (jobId) {
      loadJobDetails();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const loadJobDetails = async () => {
    setIsLoading(true);
    try {
      const jobData = await container.getJobByIdUseCase.execute(jobId);
      setJob(jobData);
    } catch (error: any) {
      console.error('Error loading job:', error);
      toast.error(error.message || 'Failed to load job details');
      router.push('/dashboard/jobs');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!job) return;

    setIsDeleting(true);
    try {
      await container.deleteJobUseCase.execute(job.id);
      toast.success('Job deleted successfully');
      router.push('/dashboard/jobs');
    } catch (error: any) {
      console.error('Error deleting job:', error);
      toast.error(error.message || 'Failed to delete job');
    } finally {
      setIsDeleting(false);
      setShowDeleteDialog(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
        <div className="container mx-auto py-10 px-4 max-w-5xl">
          <Skeleton className="h-12 w-32 mb-8" />
          <Card className="border-none shadow-xl">
            <CardHeader>
              <Skeleton className="h-10 w-3/4 mb-4" />
              <Skeleton className="h-6 w-1/2" />
            </CardHeader>
            <CardContent className="space-y-6">
              <Skeleton className="h-48 w-full" />
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!job) {
    return null;
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <div className="container mx-auto py-10 px-4 max-w-5xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.push('/dashboard/jobs')}
          className="mb-8 hover:bg-white/80"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Jobs
        </Button>

        {/* Main Card */}
        <Card className="group relative overflow-hidden border-none shadow-2xl bg-white/90 backdrop-blur-sm">
          {/* Gradient Border Effect */}
          <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
          <div className="absolute inset-0.5 bg-white rounded-xl"></div>
          
          <div className="relative z-10">
            {/* Header */}
            <CardHeader className="pb-6 border-b border-gray-100">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                      <Briefcase className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-4xl font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                      {job.title}
                    </CardTitle>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {job.status === 'open' ? (
                      <Badge className="bg-linear-to-r from-green-500 to-emerald-600 text-white border-none px-4 py-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 mr-2" />
                        Open Position
                      </Badge>
                    ) : (
                      <Badge className="bg-linear-to-r from-gray-400 to-slate-500 text-white border-none px-4 py-2 text-sm">
                        <XCircle className="h-4 w-4 mr-2" />
                        Closed
                      </Badge>
                    )}
                    <Badge variant="outline" className="border-2 border-purple-200 text-purple-700 bg-purple-50 px-4 py-2 text-sm">
                      <Users className="h-4 w-4 mr-2" />
                      Top {job.top_k} Candidates
                    </Badge>
                  </div>
                </div>

                {/* Action Buttons */}
                {user?.role === 'recruiter' && (
                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => router.push(`/dashboard/jobs/${job.id}/edit`)}
                      className="border-2 hover:bg-blue-50 hover:border-blue-300"
                    >
                      <Edit className="h-5 w-5 mr-2" />
                      Edit Job
                    </Button>
                    <Button
                      variant="destructive"
                      size="lg"
                      onClick={() => setShowDeleteDialog(true)}
                      className="bg-linear-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
                    >
                      <Trash2 className="h-5 w-5 mr-2" />
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>

            {/* Content */}
            <CardContent className="pt-8">
              <div className="space-y-8">
                {/* Job Description */}
                <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <Building2 className="h-6 w-6 text-blue-600" />
                    Job Description
                  </h3>
                  <div className="prose max-w-none">
                    <div className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {job.description}
                    </div>
                  </div>
                </div>

                {/* Job Information Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Posted Date */}
                  <div className="bg-white border-2 border-blue-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Calendar className="h-5 w-5 text-blue-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-gray-600">Posted On</h4>
                    </div>
                    <p className="text-lg font-bold text-gray-900 ml-11">
                      {formatDate(job.created_at)}
                    </p>
                  </div>

                  {/* Closed Date */}
                  {job.closed_at && (
                    <div className="bg-white border-2 border-red-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-red-100 rounded-lg">
                          <Clock className="h-5 w-5 text-red-600" />
                        </div>
                        <h4 className="text-sm font-semibold text-gray-600">Closed On</h4>
                      </div>
                      <p className="text-lg font-bold text-gray-900 ml-11">
                        {formatDate(job.closed_at)}
                      </p>
                    </div>
                  )}

                  {/* Company Info */}
                  <div className="bg-white border-2 border-purple-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-purple-100 rounded-lg">
                        <Building2 className="h-5 w-5 text-purple-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-gray-600">Company ID</h4>
                    </div>
                    <p className="text-lg font-bold text-gray-900 ml-11 truncate">
                      {job.company_id}
                    </p>
                  </div>

                  {/* Recruiter Info */}
                  <div className="bg-white border-2 border-green-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="p-2 bg-green-100 rounded-lg">
                        <Users className="h-5 w-5 text-green-600" />
                      </div>
                      <h4 className="text-sm font-semibold text-gray-600">Recruiter ID</h4>
                    </div>
                    <p className="text-lg font-bold text-gray-900 ml-11 truncate">
                      {job.recruiter_id}
                    </p>
                  </div>
                </div>

                {/* Job ID */}
                <div className="bg-linear-to-r from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-600 mb-1">Job ID</h4>
                      <p className="text-lg font-mono text-gray-900">{job.id}</p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        navigator.clipboard.writeText(job.id);
                        toast.success('Job ID copied to clipboard');
                      }}
                    >
                      Copy ID
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </div>
        </Card>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the job posting
                <span className="font-semibold"> &quot;{job.title}&quot;</span> and all associated data.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                disabled={isDeleting}
                className="bg-red-600 hover:bg-red-700"
              >
                {isDeleting ? 'Deleting...' : 'Delete Job'}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
