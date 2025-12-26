/**
 * Application: Login Use Case
 * Handles admin/recruiter login business logic
 */
import { IAuthRepository, LoginDTO, AuthResponse } from '@/src/core/domain/repositories/IAuthRepository';

export class LoginUseCase {
  constructor(private authRepository: IAuthRepository) {}

  async execute(data: LoginDTO): Promise<AuthResponse> {
    return await this.authRepository.login(data);
  }
}
