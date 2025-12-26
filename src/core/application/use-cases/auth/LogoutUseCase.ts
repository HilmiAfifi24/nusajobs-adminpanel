/**
 * Application: Logout Use Case
 * Handles admin/recruiter logout business logic
 */
import { IAuthRepository } from '@/src/core/domain/repositories/IAuthRepository';

export class LogoutUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(): Promise<void> {
    await this.authRepository.logout();
  }
}
