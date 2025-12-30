'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { container } from '@/src/infrastructure/di/container';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { Label } from '@/src/components/ui/label';
import { Skeleton } from '@/src/components/ui/skeleton';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { ArrowLeft, Briefcase, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const jobFieldEnum = [
  "Admin & HR",
  "Marketing & Sales",
  "Operations & Logistics",
  "Finance & Accounting",
  "IT & Technology",
  "Design & Creative",
  "Media & Communications",
  "Engineering",
  "Healthcare",
  "Education & Training",
  "Retail & Customer Service",
  "Legal",
  "Government & NGO",
  "Manufacturing & Industrial",
  "Real Estate & Construction",
  "Transportation & Aviation",
  "Food & Hospitality (F&B)",
  "Research & Science",
  "Environment & Energy",
  "Insurance & Digital Finance",
  "Security & Safety (HSE/K3)",
  "Agriculture & Marine",
  "Arts, Culture & Entertainment",
  "Psychology & Counseling"
] as const;

const jobTypeEnum = ["internship", "full_time", "part_time", "contract", "freelance"] as const;

const jobSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  job_field: z.enum(jobFieldEnum),
  job_type: z.enum(jobTypeEnum),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  location: z.string().min(2, 'Location must be at least 2 characters'),
  top_k: z.number().min(1, 'Must be at least 1').max(100, 'Cannot exceed 100'),
  status: z.enum(['open', 'closed']),
});

type JobFormData = z.infer<typeof jobSchema>;

export default function EditJobPage() {
  const router = useRouter();
  const params = useParams();
  const jobId = params.id as string;
  const { user } = useAuth();

  const [isLoadingJob, setIsLoadingJob] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect admin users - they don't have edit permission
  useEffect(() => {
    if (user && user.role === 'admin') {
      toast.error('Admin users do not have permission to edit jobs');
      router.push(`/dashboard/jobs/${jobId}`);
    }
  }, [user, jobId, router]);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<JobFormData>({
    resolver: zodResolver(jobSchema),
    defaultValues: {
      title: '',
      job_field: undefined,
      job_type: undefined,
      description: '',
      location: '',
      top_k: 5,
      status: 'open',
    },
  });

  const statusValue = watch('status');
  const jobFieldValue = watch('job_field');
  const jobTypeValue = watch('job_type');

  useEffect(() => {
    if (jobId) {
      loadJobData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jobId]);

  const loadJobData = async () => {
    setIsLoadingJob(true);
    try {
      const job = await container.getJobByIdUseCase.execute(jobId);
      
      setValue('title', job.title);
      setValue('job_field', job.job_field as any);
      setValue('job_type', job.job_type as any);
      setValue('description', job.description);
      setValue('location', job.location);
      setValue('top_k', job.top_k);
      setValue('status', job.status as 'open' | 'closed');
    } catch (error: any) {
      console.error('Error loading job:', error);
      toast.error(error.message || 'Failed to load job data');
      router.push('/dashboard/jobs');
    } finally {
      setIsLoadingJob(false);
    }
  };

  const onSubmit = async (data: JobFormData) => {
    setIsSubmitting(true);
    try {
      await container.updateJobUseCase.execute(jobId, data);
      
      toast.success('Job updated successfully!');
      router.push(`/dashboard/jobs/${jobId}`);
    } catch (error: any) {
      console.error('Error updating job:', error);
      toast.error(error.message || 'Failed to update job');
    } finally {
      setIsSubmitting(false);
    } 
  };

  if (isLoadingJob) {
    return (
      <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
        <div className="container mx-auto py-10 px-4 max-w-4xl">
          <Skeleton className="h-12 w-32 mb-8" />
          <Card className="border-none shadow-xl">
            <CardHeader>
              <Skeleton className="h-8 w-48 mb-2" />
              <Skeleton className="h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-6">
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50/30 to-purple-50/30">
      <div className="container mx-auto py-10 px-4 max-w-4xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => router.push(`/dashboard/jobs/${jobId}`)}
          className="mb-8 hover:bg-white/80"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Job Details
        </Button>

        {/* Form Card */}
        <Card className="group relative overflow-hidden border-none shadow-2xl bg-white/90 backdrop-blur-sm">
          {/* Gradient Border Effect */}
          <div className="absolute inset-0 bg-linear-to-br from-blue-500 via-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl"></div>
          <div className="absolute inset-0.5 bg-white rounded-xl"></div>

          <div className="relative z-10">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-3 bg-linear-to-br from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <Briefcase className="h-6 w-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-3xl font-bold bg-linear-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                    Edit Job Posting
                  </CardTitle>
                  <CardDescription className="text-base mt-1">
                    Update job details and status
                  </CardDescription>
                </div>
              </div>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Job Title */}
                <div className="space-y-2">
                  <Label htmlFor="title" className="text-base font-semibold text-gray-700">
                    Job Title <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="title"
                    {...register('title')}
                    placeholder="e.g., Senior Frontend Developer"
                    className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                    disabled={isSubmitting}
                  />
                  {errors.title && (
                    <p className="text-sm text-red-600 font-medium">{errors.title.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Job Field */}
                  <div className="space-y-2">
                    <Label htmlFor="job_field" className="text-base font-semibold text-gray-700">
                      Job Field <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={jobFieldValue}
                      onValueChange={(value) => setValue('job_field', value as any)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-12 text-base border-2 bg-white hover:border-blue-400 focus:border-blue-500">
                        <SelectValue placeholder="Select job field" />
                      </SelectTrigger>
                      <SelectContent className="max-h-96 bg-white z-50">
                        <SelectItem value="Admin & HR">Admin & HR</SelectItem>
                        <SelectItem value="Marketing & Sales">Marketing & Sales</SelectItem>
                        <SelectItem value="Operations & Logistics">Operations & Logistics</SelectItem>
                        <SelectItem value="Finance & Accounting">Finance & Accounting</SelectItem>
                        <SelectItem value="IT & Technology">IT & Technology</SelectItem>
                        <SelectItem value="Design & Creative">Design & Creative</SelectItem>
                        <SelectItem value="Media & Communications">Media & Communications</SelectItem>
                        <SelectItem value="Engineering">Engineering</SelectItem>
                        <SelectItem value="Healthcare">Healthcare</SelectItem>
                        <SelectItem value="Education & Training">Education & Training</SelectItem>
                        <SelectItem value="Retail & Customer Service">Retail & Customer Service</SelectItem>
                        <SelectItem value="Legal">Legal</SelectItem>
                        <SelectItem value="Government & NGO">Government & NGO</SelectItem>
                        <SelectItem value="Manufacturing & Industrial">Manufacturing & Industrial</SelectItem>
                        <SelectItem value="Real Estate & Construction">Real Estate & Construction</SelectItem>
                        <SelectItem value="Transportation & Aviation">Transportation & Aviation</SelectItem>
                        <SelectItem value="Food & Hospitality (F&B)">Food & Hospitality (F&B)</SelectItem>
                        <SelectItem value="Research & Science">Research & Science</SelectItem>
                        <SelectItem value="Environment & Energy">Environment & Energy</SelectItem>
                        <SelectItem value="Insurance & Digital Finance">Insurance & Digital Finance</SelectItem>
                        <SelectItem value="Security & Safety (HSE/K3)">Security & Safety (HSE/K3)</SelectItem>
                        <SelectItem value="Agriculture & Marine">Agriculture & Marine</SelectItem>
                        <SelectItem value="Arts, Culture & Entertainment">Arts, Culture & Entertainment</SelectItem>
                        <SelectItem value="Psychology & Counseling">Psychology & Counseling</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.job_field && (
                      <p className="text-sm text-red-600 font-medium">{errors.job_field.message}</p>
                    )}
                  </div>

                  {/* Job Type */}
                  <div className="space-y-2">
                    <Label htmlFor="job_type" className="text-base font-semibold text-gray-700">
                      Job Type <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={jobTypeValue}
                      onValueChange={(value) => setValue('job_type', value as any)}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-12 text-base border-2 bg-white hover:border-blue-400 focus:border-blue-500">
                        <SelectValue placeholder="Select job type" />
                      </SelectTrigger>
                      <SelectContent className="bg-white z-50">
                        <SelectItem value="internship">Internship</SelectItem>
                        <SelectItem value="full_time">Full Time</SelectItem>
                        <SelectItem value="part_time">Part Time</SelectItem>
                        <SelectItem value="contract">Contract</SelectItem>
                        <SelectItem value="freelance">Freelance</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.job_type && (
                      <p className="text-sm text-red-600 font-medium">{errors.job_type.message}</p>
                    )}
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <Label htmlFor="location" className="text-base font-semibold text-gray-700">
                    Location <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="location"
                    {...register('location')}
                    placeholder="e.g., Jakarta, Indonesia"
                    className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                    disabled={isSubmitting}
                  />
                  {errors.location && (
                    <p className="text-sm text-red-600 font-medium">{errors.location.message}</p>
                  )}
                </div>

                {/* Job Description */}
                <div className="space-y-2">
                  <Label htmlFor="description" className="text-base font-semibold text-gray-700">
                    Job Description <span className="text-red-500">*</span>
                  </Label>
                  <Textarea
                    id="description"
                    {...register('description')}
                    placeholder="Describe the job responsibilities, requirements, and qualifications..."
                    className="min-h-50 text-base border-2 focus:border-blue-500 transition-colors resize-none"
                    disabled={isSubmitting}
                  />
                  {errors.description && (
                    <p className="text-sm text-red-600 font-medium">{errors.description.message}</p>
                  )}
                  <p className="text-sm text-gray-500">
                    Provide detailed information about the position
                  </p>
                </div>

                {/* Top K and Status Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Top K Candidates */}
                  <div className="space-y-2">
                    <Label htmlFor="top_k" className="text-base font-semibold text-gray-700">
                      Number of Top Candidates <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="top_k"
                      type="number"
                      {...register('top_k', { valueAsNumber: true })}
                      min="1"
                      max="100"
                      className="h-12 text-base border-2 focus:border-blue-500 transition-colors"
                      disabled={isSubmitting}
                    />
                    {errors.top_k && (
                      <p className="text-sm text-red-600 font-medium">{errors.top_k.message}</p>
                    )}
                    <p className="text-sm text-gray-500">
                      Number of best-matched candidates to shortlist (1-100)
                    </p>
                  </div>

                  {/* Job Status */}
                  <div className="space-y-2">
                    <Label htmlFor="status" className="text-base font-semibold text-gray-700">
                      Job Status <span className="text-red-500">*</span>
                    </Label>
                    <Select
                      value={statusValue}
                      onValueChange={(value) => setValue('status', value as 'open' | 'closed')}
                      disabled={isSubmitting}
                    >
                      <SelectTrigger className="h-12 text-base border-2 focus:border-blue-500 transition-colors">
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open" className="text-base">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-green-500"></div>
                            <span>Open - Accepting Applications</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="closed" className="text-base">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-red-500"></div>
                            <span>Closed - Not Accepting Applications</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.status && (
                      <p className="text-sm text-red-600 font-medium">{errors.status.message}</p>
                    )}
                    <p className="text-sm text-gray-500">
                      {statusValue === 'closed' 
                        ? 'Closing will stop accepting new applications'
                        : 'Job is currently accepting applications'
                      }
                    </p>
                  </div>
                </div>

                {/* Status Warning */}
                {statusValue === 'closed' && (
                  <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-amber-100 rounded-lg">
                        <svg className="h-5 w-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-amber-900 mb-1">Closing this job</h4>
                        <p className="text-sm text-amber-800">
                          This will mark the job as closed and stop accepting new candidate applications. The job will be timestamped with a closed date.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-col-reverse sm:flex-row gap-4 pt-4 border-t">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.push(`/dashboard/jobs/${jobId}`)}
                    disabled={isSubmitting}
                    className="flex-1 h-12 text-base border-2 hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 h-12 text-base bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                        Updating Job...
                      </>
                    ) : (
                      <>
                        <Save className="h-5 w-5 mr-2" />
                        Update Job
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </div>
        </Card>

        {/* Info Card */}
        <Card className="mt-6 border-blue-200 bg-blue-50/50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <svg className="h-5 w-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-blue-900 mb-1">Job Update Information</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Changes will be reflected immediately after saving</li>
                  <li>• Changing status to &quot;Closed&quot; will automatically set the closed date</li>
                  <li>• Reopening a closed job will clear the closed date</li>
                  <li>• Job description changes may affect candidate matching</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
