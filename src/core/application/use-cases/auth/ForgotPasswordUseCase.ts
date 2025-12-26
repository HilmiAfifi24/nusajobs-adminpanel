/**
 * Application: Forgot Password Use Case
 * Sends password reset email request
 */
import { IAuthRepository } from '@/src/core/domain/repositories/IAuthRepository';

export interface ForgotPasswordDTO {
  email: string;
}

export class ForgotPasswordUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(data: ForgotPasswordDTO): Promise<{ message: string }> {
    return await this.authRepository.forgotPassword(data.email);
  }
}
