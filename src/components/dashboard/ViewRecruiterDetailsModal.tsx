'use client';

import React, { useState, useEffect } from 'react';
import { container } from '@/src/infrastructure/di/container';
import { RecruiterDetails } from '@/src/core/domain/entities/RecruiterDetails';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import {
  User,
  Mail,
  Building2,
  Loader2,
  AlertCircle,
  Calendar,
  Activity,
  CheckCircle2,
  XCircle,
  Briefcase,
  MapPin,
  Shield,
} from 'lucide-react';
import { Badge } from '@/src/components/ui/badge';

interface ViewRecruiterDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  recruiterId: string | null;
}

export function ViewRecruiterDetailsModal({ isOpen, onClose, recruiterId }: ViewRecruiterDetailsModalProps) {
  const [details, setDetails] = useState<RecruiterDetails | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen && recruiterId) {
      fetchDetails();
    } else {
      setDetails(null);
      setError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, recruiterId]);

  const fetchDetails = async () => {
    if (!recruiterId) return;

    setIsLoading(true);
    setError(null);

    try {
      const result = await container.recruiterRepository.getRecruiterDetails(recruiterId);
      setDetails(result);
    } catch (err: any) {
      setError(err.message || 'Failed to load recruiter details');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Never';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Recruiter Details</DialogTitle>
          <DialogDescription>
            Comprehensive information about the recruiter
          </DialogDescription>
        </DialogHeader>

        {isLoading && (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          </div>
        )}

        {error && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {!isLoading && !error && details && (
          <div className="space-y-6 py-4">
            {/* Status Banner */}
            <div className={`rounded-lg p-4 ${details.isActive ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {details.isActive ? (
                    <CheckCircle2 className="h-6 w-6 text-green-600" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600" />
                  )}
                  <div>
                    <p className={`font-semibold ${details.isActive ? 'text-green-900' : 'text-red-900'}`}>
                      {details.isActive ? 'Active Account' : 'Inactive Account'}
                    </p>
                    <p className={`text-sm ${details.isActive ? 'text-green-700' : 'text-red-700'}`}>
                      {details.isEmailVerified ? 'Email verified' : 'Email not verified'}
                    </p>
                  </div>
                </div>
                <Badge variant={details.isActive ? 'default' : 'destructive'} className="px-3 py-1">
                  {details.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
            </div>

            {/* Personal Information */}
            <div className="rounded-lg border bg-white p-5 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <User className="h-5 w-5 text-blue-600" />
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-base font-semibold text-gray-900">{details.name}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-base font-semibold text-gray-900 flex items-center gap-2">
                    <Mail className="h-4 w-4 text-gray-400" />
                    {details.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Company Information */}
            <div className="rounded-lg border bg-white p-5 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Building2 className="h-5 w-5 text-blue-600" />
                Company Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500">Company Name</p>
                  <p className="text-base font-semibold text-gray-900">{details.company.name}</p>
                </div>
                {details.company.industry && (
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-gray-500">Industry</p>
                    <p className="text-base font-semibold text-gray-900 flex items-center gap-2">
                      <Briefcase className="h-4 w-4 text-gray-400" />
                      {details.company.industry}
                    </p>
                  </div>
                )}
                {details.company.location && (
                  <div className="space-y-1 md:col-span-2">
                    <p className="text-sm font-medium text-gray-500">Location</p>
                    <p className="text-base font-semibold text-gray-900 flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      {details.company.location}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Permissions */}
            <div className="rounded-lg border bg-white p-5 space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                Permissions
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {Object.entries(details.permissions).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                    <span className="text-sm font-medium text-gray-700">
                      {key.replace('can', '').replace(/([A-Z])/g, ' $1').trim()}
                    </span>
                    {value ? (
                      <CheckCircle2 className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-gray-300" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border bg-linear-to-br from-blue-50 to-blue-100 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-700">Total Jobs Posted</p>
                    <p className="text-3xl font-bold text-blue-900 mt-1">{details.jobsPosted}</p>
                  </div>
                  <Briefcase className="h-10 w-10 text-blue-600 opacity-50" />
                </div>
              </div>
              <div className="rounded-lg border bg-linear-to-br from-green-50 to-green-100 p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-700">Active Jobs</p>
                    <p className="text-3xl font-bold text-green-900 mt-1">{details.activeJobs}</p>
                  </div>
                  <Activity className="h-10 w-10 text-green-600 opacity-50" />
                </div>
              </div>
            </div>

            {/* Activity Information */}
            <div className="rounded-lg border bg-white p-5 space-y-3">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Activity Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500">Joined Date</p>
                  <p className="text-base font-semibold text-gray-900">{formatDate(details.createdAt)}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-gray-500">Last Login</p>
                  <p className="text-base font-semibold text-gray-900">{formatDate(details.lastLogin)}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button type="button" variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
