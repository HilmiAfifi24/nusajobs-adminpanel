'use client';

import React, { useState, useEffect } from 'react';
import { container } from '@/src/infrastructure/di/container';
import { RecruiterPermissions } from '@/src/core/domain/entities/RecruiterDetails';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { Checkbox } from '@/src/components/ui/checkbox';
import { Label } from '@/src/components/ui/label';
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  Shield,
  Briefcase,
  Eye,
  MessageSquare,
  BarChart3,
  Edit3,
  Trash2,
} from 'lucide-react';

interface EditPermissionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  recruiterId: string | null;
  recruiterName: string;
  currentPermissions: RecruiterPermissions | null;
  onSuccess: () => void;
}

export function EditPermissionsModal({
  isOpen,
  onClose,
  recruiterId,
  recruiterName,
  currentPermissions,
  onSuccess,
}: EditPermissionsModalProps) {
  const [permissions, setPermissions] = useState<RecruiterPermissions>({
    canPostJobs: false,
    canEditJobs: false,
    canDeleteJobs: false,
    canViewApplications: false,
    canRespondToApplications: false,
    canAccessAnalytics: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen && currentPermissions) {
      setPermissions(currentPermissions);
      setSuccess(false);
      setError(null);
    }
  }, [isOpen, currentPermissions]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterId) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await container.recruiterRepository.updatePermissions(recruiterId, { permissions });
      setSuccess(true);
      
      setTimeout(() => {
        onSuccess();
        onClose();
      }, 1500);
    } catch (err: any) {
      setError(err.message || 'Failed to update permissions');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      setError(null);
      setSuccess(false);
    }
  };

  const permissionConfig = [
    {
      key: 'canPostJobs' as keyof RecruiterPermissions,
      label: 'Post Jobs',
      description: 'Create new job postings',
      icon: Briefcase,
      color: 'text-blue-600',
    },
    {
      key: 'canEditJobs' as keyof RecruiterPermissions,
      label: 'Edit Jobs',
      description: 'Modify existing job postings',
      icon: Edit3,
      color: 'text-green-600',
    },
    {
      key: 'canDeleteJobs' as keyof RecruiterPermissions,
      label: 'Delete Jobs',
      description: 'Remove job postings',
      icon: Trash2,
      color: 'text-red-600',
    },
    {
      key: 'canViewApplications' as keyof RecruiterPermissions,
      label: 'View Applications',
      description: 'See candidate applications',
      icon: Eye,
      color: 'text-purple-600',
    },
    {
      key: 'canRespondToApplications' as keyof RecruiterPermissions,
      label: 'Respond to Applications',
      description: 'Accept or reject applications',
      icon: MessageSquare,
      color: 'text-orange-600',
    },
    {
      key: 'canAccessAnalytics' as keyof RecruiterPermissions,
      label: 'Access Analytics',
      description: 'View recruitment statistics',
      icon: BarChart3,
      color: 'text-indigo-600',
    },
  ];

  if (success) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-green-500 to-emerald-500 shadow-lg">
              <CheckCircle2 className="h-8 w-8 text-white" />
            </div>
            <DialogTitle className="text-2xl">Permissions Updated!</DialogTitle>
            <DialogDescription className="text-base">
              The permissions for {recruiterName} have been successfully updated
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-600" />
            <DialogTitle className="text-2xl font-bold">Edit Permissions</DialogTitle>
          </div>
          <DialogDescription>
            Manage permissions for <span className="font-semibold">{recruiterName}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {permissionConfig.map((config) => {
                const Icon = config.icon;
                return (
                  <div
                    key={config.key}
                    className="flex items-start space-x-3 rounded-lg border p-4 hover:bg-gray-50 transition-colors"
                  >
                    <Checkbox
                      id={config.key}
                      checked={permissions[config.key]}
                      onCheckedChange={(checked) =>
                        setPermissions({ ...permissions, [config.key]: checked })
                      }
                      disabled={isSubmitting}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className={`h-4 w-4 ${config.color}`} />
                        <Label
                          htmlFor={config.key}
                          className="font-semibold text-gray-900 cursor-pointer"
                        >
                          {config.label}
                        </Label>
                      </div>
                      <p className="text-sm text-gray-500">{config.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <Alert className="bg-blue-50 border-blue-200">
              <Shield className="h-4 w-4 text-blue-700" />
              <AlertDescription className="text-sm leading-relaxed">
                <span className="font-medium text-blue-900">Note:</span>
                <span className="text-blue-700"> Changes will take effect immediately. The recruiter may need to refresh their session.</span>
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
              className="bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Updating...
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4" />
                  Update Permissions
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
