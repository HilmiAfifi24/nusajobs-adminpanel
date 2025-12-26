/**
 * Application: Reset Password Use Case
 * Resets user password with token
 */
import { IAuthRepository } from '@/src/core/domain/repositories/IAuthRepository';

export interface ResetPasswordDTO {
  token: string;
  newPassword: string;
}

export class ResetPasswordUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(data: ResetPasswordDTO): Promise<{ message: string }> {
    return await this.authRepository.resetPassword(data.token, data.newPassword);
  }
}
