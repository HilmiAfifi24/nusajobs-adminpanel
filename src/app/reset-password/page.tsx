'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { ResetPasswordForm } from '@/src/components/auth/ResetPasswordForm';
import { container } from '@/src/infrastructure/di/container';
import { Alert, AlertDescription } from '@/src/components/ui/alert';
import { AlertCircle } from 'lucide-react';

function ResetPasswordContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');
  const error = !token ? 'Invalid or missing reset token' : null;

  const handleResetPassword = async (resetToken: string, password: string) => {
    await container.resetPasswordUseCase.execute({
      token: resetToken,
      newPassword: password,
    });
  };

  if (error || !token) {
    return (
      <AuthLayout
        title="Invalid Reset Link"
        description="The password reset link is invalid or has expired."
      >
        <Alert variant="destructive" className="mb-4">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error || 'Invalid or missing reset token. Please request a new password reset link.'}
          </AlertDescription>
        </Alert>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create New Password"
      description="Choose a strong password to secure your admin account."
    >
      <ResetPasswordForm token={token} onSubmit={handleResetPassword} />
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
          <div className="text-center space-y-4">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-gray-600 font-medium">Loading...</p>
          </div>
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}

