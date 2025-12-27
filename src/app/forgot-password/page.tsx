'use client';

import { AuthLayout } from '@/src/components/auth/AuthLayout';
import { ForgotPasswordForm } from '@/src/components/auth/ForgotPasswordForm';
import { container } from '@/src/infrastructure/di/container';

export default function ForgotPasswordPage() {
  const handleForgotPassword = async (email: string) => {
    await container.forgotPasswordUseCase.execute({ email });
  };

  return (
    <AuthLayout
      title="Reset Your Password"
      description="Forgot your password? No problem! We'll help you reset it quickly and securely."
    >
      <ForgotPasswordForm onSubmit={handleForgotPassword} />
    </AuthLayout>
  );
}
