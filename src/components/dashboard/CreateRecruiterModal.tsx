'use client';

import React, { useState, useEffect } from 'react';
import { container } from '@/src/infrastructure/di/container';
import { Company, CreateRecruiterDTO } from '@/src/core/domain/entities/Company';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/src/components/ui/select';
import { Alert, AlertDescription } from '@/src/components/ui/alert';

import { 
  User, 
  Mail, 
  Building2, 
  Loader2, 
  CheckCircle2, 
  AlertCircle,
  Key,
  Copy,
  Check
} from 'lucide-react';

interface CreateRecruiterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateRecruiterModal({ isOpen, onClose, onSuccess }: CreateRecruiterModalProps) {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoadingCompanies, setIsLoadingCompanies] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any>(null);
  const [copiedPassword, setCopiedPassword] = useState(false);

  const [formData, setFormData] = useState<CreateRecruiterDTO>({
    email: '',
    name: '',
    companyId: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Fetch companies when modal opens
  useEffect(() => {
    if (isOpen && companies.length === 0) {
      fetchCompanies();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const fetchCompanies = async () => {
    setIsLoadingCompanies(true);
    try {
      const result = await container.getCompaniesUseCase.execute();
      setCompanies(result);
    } catch (err: any) {
      setError(err.message || 'Failed to load companies');
    } finally {
      setIsLoadingCompanies(false);
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.name || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.companyId) {
      newErrors.companyId = 'Please select a company';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    setError(null);

    try {
      const result = await container.createRecruiterUseCase.execute(formData);
      setSuccessData(result);
      onSuccess();
      
      // Reset form after 5 seconds
      setTimeout(() => {
        handleClose();
      }, 5000);
    } catch (err: any) {
      setError(err.message || 'Failed to create recruiter');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setFormData({ email: '', name: '', companyId: '' });
    setErrors({});
    setError(null);
    setSuccessData(null);
    setCopiedPassword(false);
    onClose();
  };

  const copyPassword = () => {
    if (successData?.tempPassword) {
      navigator.clipboard.writeText(successData.tempPassword);
      setCopiedPassword(true);
      setTimeout(() => setCopiedPassword(false), 2000);
    }
  };

  // Success view
  if (successData) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-green-500 to-emerald-500 shadow-lg">
              <CheckCircle2 className="h-8 w-8 text-white" />
            </div>
            <DialogTitle className="text-2xl">Recruiter Created!</DialogTitle>
            <DialogDescription className="text-base">
              The recruiter account has been successfully created
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="rounded-lg border bg-gray-50 p-4 space-y-3">
              <div className="flex items-start gap-3">
                <User className="h-5 w-5 text-gray-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Name</p>
                  <p className="text-base font-semibold text-gray-900">{successData.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-gray-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Email</p>
                  <p className="text-base font-semibold text-gray-900">{successData.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-gray-500 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-500">Company</p>
                  <p className="text-base font-semibold text-gray-900">{successData.companyName}</p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-start gap-3 mb-3">
                <Key className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-semibold text-blue-900">Temporary Password</p>
                  <p className="text-xs text-blue-700">Send this to the recruiter</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <code className="flex-1 rounded bg-white px-3 py-2 text-sm font-mono font-semibold text-gray-900 border">
                  {successData.tempPassword}
                </code>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={copyPassword}
                  className="shrink-0"
                >
                  {copiedPassword ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>

            <Alert className="bg-green-50 border-green-200">
              <CheckCircle2 className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">
                Login credentials have been sent to the recruiters email
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter>
            <Button onClick={handleClose} className="w-full">
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
  }

  // Form view
  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Create New Recruiter</DialogTitle>
          <DialogDescription>
            Add a new recruiter account to the system
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 py-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {!isLoadingCompanies && companies.length === 0 && !error && (
              <Alert className="bg-amber-50 border-amber-200">
                <AlertCircle className="h-4 w-4 text-amber-600" />
                <AlertDescription className="text-amber-800">
                  No companies found in the database. Please run the seed script first: 
                  <code className="ml-1 px-2 py-0.5 bg-amber-100 rounded text-xs">npm run seed</code>
                </AlertDescription>
              </Alert>
            )}

            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold">
                Full Name <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter recruiter's full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={`pl-10 h-11 ${errors.name ? 'border-red-500 focus:border-red-500' : ''}`}
                  disabled={isSubmitting}
                />
              </div>
              {errors.name && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold">
                Email Address <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="recruiter@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={`pl-10 h-11 ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                  disabled={isSubmitting}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.email}
                </p>
              )}
            </div>

            {/* Company Field */}
            <div className="space-y-2">
              <Label htmlFor="company" className="text-sm font-semibold">
                Company <span className="text-red-500">*</span>
              </Label>
              <Select
                value={formData.companyId}
                onValueChange={(value) => setFormData({ ...formData, companyId: value })}
                disabled={isSubmitting || isLoadingCompanies}
              >
                <SelectTrigger 
                  id="company"
                  className={`h-11 bg-white ${errors.companyId ? 'border-red-500' : ''}`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-gray-400" />
                    <SelectValue placeholder="Select a company" />
                  </div>
                </SelectTrigger>
                <SelectContent className="bg-white z-50">
                  {isLoadingCompanies ? (
                    <div className="flex items-center justify-center py-4">
                      <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
                    </div>
                  ) : companies.length === 0 ? (
                    <div className="px-2 py-4 text-center text-sm text-gray-500">
                      No companies available
                    </div>
                  ) : (
                    companies.map((company) => (
                      <SelectItem 
                        key={company.id} 
                        value={company.id}
                        className="cursor-pointer hover:bg-gray-100 focus:bg-gray-100"
                      >
                        {company.name}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
              {errors.companyId && (
                <p className="text-sm text-red-500 flex items-center gap-1">
                  <AlertCircle className="h-3 w-3" />
                  {errors.companyId}
                </p>
              )}
            </div>

            <Alert className="bg-blue-50 border-blue-200 mt-4">
              <Key className="h-4 w-4 text-blue-700" />
              <AlertDescription className="text-sm leading-relaxed">
                <span className="font-medium text-blue-900">A temporary password</span>
                <span className="text-blue-700"> will be generated and sent to the recruiter&apos;s email</span>
              </AlertDescription>
            </Alert>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Creating...
                </>
              ) : (
                'Create Recruiter'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
