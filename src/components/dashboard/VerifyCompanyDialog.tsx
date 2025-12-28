'use client';

import React from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/src/components/ui/alert-dialog';
import { Button } from '@/src/components/ui/button';
import { CheckCircle2, XCircle } from 'lucide-react';

interface VerifyCompanyDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  companyName: string;
  currentStatus: string;
  isLoading: boolean;
}

export function VerifyCompanyDialog({
  isOpen,
  onClose,
  onConfirm,
  companyName,
  currentStatus,
  isLoading,
}: VerifyCompanyDialogProps) {
  const isVerified = currentStatus === 'verified';
  const action = isVerified ? 'Unverify' : 'Verify';

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            {isVerified ? (
              <XCircle className="h-5 w-5 text-amber-600" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-green-600" />
            )}
            {action} Company
          </AlertDialogTitle>
          <AlertDialogDescription>
            Are you sure you want to {action.toLowerCase()} <strong>{companyName}</strong>?
            {isVerified ? (
              <span className="block mt-2 text-amber-600">
                This will change the company status to unverified.
              </span>
            ) : (
              <span className="block mt-2 text-green-600">
                This will mark the company as verified and trusted.
              </span>
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isLoading}>
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isLoading}
            className={
              isVerified
                ? 'bg-amber-600 hover:bg-amber-700'
                : 'bg-green-600 hover:bg-green-700'
            }
          >
            {isLoading ? 'Processing...' : `Yes, ${action}`}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
