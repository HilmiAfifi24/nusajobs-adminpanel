'use client';

import React, { useState } from 'react';
import { container } from '@/src/infrastructure/di/container';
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
import { Textarea } from '@/src/components/ui/textarea';
import { Label } from '@/src/components/ui/label';
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';

interface DeactivateRecruiterDialogProps {
  isOpen: boolean;
  onClose: () => void;
  recruiterId: string | null;
  recruiterName: string;
  recruiterEmail: string;
  onSuccess: () => void;
}

export function DeactivateRecruiterDialog({
  isOpen,
  onClose,
  recruiterId,
  recruiterName,
  recruiterEmail,
  onSuccess,
}: DeactivateRecruiterDialogProps) {
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recruiterId) return;

    setIsSubmitting(true);
    setError(null);

    try {
      await container.recruiterRepository.deactivateRecruiter(recruiterId, {
        reason: reason.trim() || undefined,
      });
      setSuccess(true);
      
      setTimeout(() => {
        onSuccess();
        handleClose();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to deactivate recruiter');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
      setReason('');
      setError(null);
      setSuccess(false);
    }
  };

  if (success) {
    return (
      <Dialog open={isOpen} onOpenChange={handleClose}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-linear-to-br from-green-500 to-emerald-500 shadow-lg">
              <CheckCircle2 className="h-8 w-8 text-white" />
            </div>
            <DialogTitle className="text-2xl">Account Deactivated!</DialogTitle>
            <DialogDescription className="text-base">
              The recruiter account has been successfully deactivated
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <DialogTitle className="text-xl font-bold text-gray-900">
                Deactivate Recruiter
              </DialogTitle>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Warning Alert */}
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                <strong>Warning:</strong> This action will immediately deactivate the recruiter&apos;s account and all their active job postings.
              </AlertDescription>
            </Alert>

            {/* Recruiter Info */}
            <div className="rounded-lg border bg-gray-50 p-4 space-y-2">
              <div className="flex items-center gap-2">
                <XCircle className="h-5 w-5 text-gray-500" />
                <span className="font-semibold text-gray-900">Recruiter Information</span>
              </div>
              <div className="ml-7 space-y-1">
                <p className="text-sm">
                  <span className="font-medium text-gray-700">Name:</span>{' '}
                  <span className="text-gray-900">{recruiterName}</span>
                </p>
                <p className="text-sm">
                  <span className="font-medium text-gray-700">Email:</span>{' '}
                  <span className="text-gray-900">{recruiterEmail}</span>
                </p>
              </div>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Reason Input */}
            <div className="space-y-2">
              <Label htmlFor="reason" className="text-sm font-semibold">
                Reason for Deactivation <span className="text-gray-400 font-normal">(Optional)</span>
              </Label>
              <Textarea
                id="reason"
                placeholder="Enter the reason for deactivating this account..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                disabled={isSubmitting}
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-gray-500">
                This reason will be logged for administrative records.
              </p>
            </div>

            {/* Confirmation Message */}
            <Alert className="bg-amber-50 border-amber-200">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-sm text-amber-800">
                The recruiter will lose access to their account immediately. You can reactivate the account later if needed.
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
              variant="destructive"
              disabled={isSubmitting}
              className="bg-linear-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deactivating...
                </>
              ) : (
                <>
                  <XCircle className="mr-2 h-4 w-4" />
                  Deactivate Account
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
