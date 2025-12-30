'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { container } from '@/src/infrastructure/di/container';
import { useAuth } from '@/src/presentation/context/AuthContext';
import { createJobSchema, CreateJobFormData } from '@/src/core/domain/validation/jobValidation';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/src/components/ui/card';
import { Label } from '@/src/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { ArrowLeft, Briefcase, FileText, Settings, Sparkles, Save, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { Separator } from '@/src/components/ui/separator';

export default function NewJobPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Redirect admin users - they don't have create permission
  useEffect(() => {
    if (user && user.role === 'admin') {
      toast.error('Admin users do not have permission to create jobs');
      router.push('/dashboard/jobs');
    }
  }, [user, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<CreateJobFormData>({
    resolver: zodResolver(createJobSchema) as any,
    defaultValues: {
      title: '',
      job_field: 'IT & Technology',
      job_type: 'full_time',
      description: '',
      location: '',
      top_k: 5,
      status: 'open',
    },
  });

  const status = watch('status');
  const jobField = watch('job_field');
  const jobType = watch('job_type');
  const descriptionValue = watch('description');

  const onSubmit = async (data: CreateJobFormData) => {
    try {
      setIsSubmitting(true);
      console.log('=== CREATE JOB FORM SUBMIT ===');
      console.log('Form data:', data);
      console.log('User:', localStorage.getItem('user'));
      console.log('Token:', localStorage.getItem('accessToken') ? 'Present' : 'Missing');

      await container.createJobUseCase.execute(data);
      
      toast.success('Job created successfully!', {
        description: 'Your job posting is now live and visible to candidates.',
      });

      // Redirect to jobs list
      setTimeout(() => {
        router.push('/dashboard/jobs');
      }, 1000);
    } catch (error: any) {
      console.error('=== CREATE JOB ERROR ===');
      console.error('Error object:', error);
      console.error('Error message:', error.message);
      console.error('Error response:', error.response);
      
      toast.error('Failed to create job', {
        description: error.message || 'Please check console for details.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    router.push('/dashboard/jobs');
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto py-8 px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="mb-4 hover:bg-white/50"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
          
          <div className="flex items-center gap-3">
            <div className="p-3 bg-linear-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Create New Job Position
              </h1>
              <p className="text-gray-600 mt-1">
                Fill in the details to post a new job opening
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Basic Information Card */}
          <Card className="border-2 hover:border-blue-200 transition-colors shadow-lg">
            <CardHeader className="bg-linear-to-r from-blue-50 to-indigo-50 border-b">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <CardTitle className="text-2xl">Basic Information</CardTitle>
              </div>
              <CardDescription>
                Provide the essential details about the job position
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              {/* Job Title */}
              <div className="space-y-2">
                <Label htmlFor="title" className="text-base font-semibold flex items-center gap-2">
                  Job Title
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g., Senior Frontend Developer"
                  {...register('title')}
                  className={`h-12 text-base ${errors.title ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.title && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span className="font-medium">⚠</span> {errors.title.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Job Field */}
                <div className="space-y-2">
                  <Label htmlFor="job_field" className="text-base font-semibold flex items-center gap-2">
                    Job Field
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={jobField}
                    onValueChange={(value) => setValue('job_field', value as any)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="h-12 text-base bg-white border-2 border-gray-200 hover:border-gray-300 focus:border-blue-500">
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
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <span className="font-medium">⚠</span> {errors.job_field.message}
                    </p>
                  )}
                </div>

                {/* Job Type */}
                <div className="space-y-2">
                  <Label htmlFor="job_type" className="text-base font-semibold flex items-center gap-2">
                    Job Type
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={jobType}
                    onValueChange={(value) => setValue('job_type', value as any)}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="h-12 text-base bg-white border-2 border-gray-200 hover:border-gray-300 focus:border-blue-500">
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
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <span className="font-medium">⚠</span> {errors.job_type.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <Label htmlFor="location" className="text-base font-semibold flex items-center gap-2">
                  Location
                  <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="location"
                  placeholder="e.g., Jakarta, Indonesia"
                  {...register('location')}
                  className={`h-12 text-base ${errors.location ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.location && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span className="font-medium">⚠</span> {errors.location.message}
                  </p>
                )}
              </div>

              <Separator />

              {/* Job Description */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="description" className="text-base font-semibold flex items-center gap-2">
                    Job Description
                    <span className="text-red-500">*</span>
                  </Label>
                  <span className="text-sm text-gray-500">
                    {descriptionValue?.length || 0} / 5000 characters
                  </span>
                </div>
                <Textarea
                  id="description"
                  placeholder="Describe the job role, responsibilities, requirements, and qualifications...&#10;&#10;You can use markdown formatting:&#10;## TECHNICAL SKILLS&#10;- Programming Languages: Python, JavaScript&#10;- Cloud Computing: AWS, Azure&#10;&#10;## RESPONSIBILITIES&#10;- Design and develop software solutions&#10;- Collaborate with team members"
                  {...register('description')}
                  className={`min-h-75 text-base font-mono ${errors.description ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                  disabled={isSubmitting}
                />
                {errors.description && (
                  <p className="text-sm text-red-500 flex items-center gap-1">
                    <span className="font-medium">⚠</span> {errors.description.message}
                  </p>
                )}
                <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg border border-blue-200">
                  💡 <strong>Tip:</strong> Use markdown formatting (##, -, **) for better readability. Include skills, responsibilities, and requirements.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Settings Card */}
          <Card className="border-2 hover:border-purple-200 transition-colors shadow-lg">
            <CardHeader className="bg-linear-to-r from-purple-50 to-pink-50 border-b">
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-purple-600" />
                <CardTitle className="text-2xl">Job Settings</CardTitle>
              </div>
              <CardDescription>
                Configure matching settings and job status
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Top K Candidates */}
                <div className="space-y-2">
                  <Label htmlFor="top_k" className="text-base font-semibold flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Top K Candidates
                    <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="top_k"
                    type="number"
                    min="1"
                    max="100"
                    {...register('top_k', { valueAsNumber: true })}
                    className={`h-12 text-base ${errors.top_k ? 'border-red-500 focus-visible:ring-red-500' : ''}`}
                    disabled={isSubmitting}
                  />
                  {errors.top_k && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <span className="font-medium">⚠</span> {errors.top_k.message}
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    Number of best matching candidates to display (1-100)
                  </p>
                </div>

                {/* Status */}
                <div className="space-y-2">
                  <Label htmlFor="status" className="text-base font-semibold flex items-center gap-2">
                    Job Status
                    <span className="text-red-500">*</span>
                  </Label>
                  <Select
                    value={status}
                    onValueChange={(value) => setValue('status', value as 'open' | 'closed')}
                    disabled={isSubmitting}
                  >
                    <SelectTrigger className="h-12 text-base">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="open" className="text-base">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 bg-green-500 rounded-full"></span>
                          Open - Accepting applications
                        </div>
                      </SelectItem>
                      <SelectItem value="closed" className="text-base">
                        <div className="flex items-center gap-2">
                          <span className="h-2 w-2 bg-gray-400 rounded-full"></span>
                          Closed - Not accepting applications
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-gray-600">
                    Control whether candidates can apply to this position
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <Card className="border-2 shadow-lg">
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={handleCancel}
                  disabled={isSubmitting}
                  className="sm:w-auto w-full"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="sm:w-auto w-full bg-linear-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Creating Job...
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-2" />
                      Create Job Position
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
