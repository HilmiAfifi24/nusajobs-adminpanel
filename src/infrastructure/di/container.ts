/**
 * Infrastructure: Dependency Injection Container
 * Manages dependencies and provides instances
 */
import { AuthRepository } from '../repositories/AuthRepository';
import { LoginUseCase } from '@/src/core/application/use-cases/auth/LoginUseCase';
import { LogoutUseCase } from '@/src/core/application/use-cases/auth/LogoutUseCase';
import { ForgotPasswordUseCase } from '@/src/core/application/use-cases/auth/ForgotPasswordUseCase';
import { ResetPasswordUseCase } from '@/src/core/application/use-cases/auth/ResetPasswordUseCase';

class Container {
  // Repositories
  public authRepository: AuthRepository;

  // Use Cases
  public loginUseCase: LoginUseCase;
  public logoutUseCase: LogoutUseCase;
  public forgotPasswordUseCase: ForgotPasswordUseCase;
  public resetPasswordUseCase: ResetPasswordUseCase;

  constructor() {
    // Initialize repositories
    this.authRepository = new AuthRepository();

    // Initialize use cases
    this.loginUseCase = new LoginUseCase(this.authRepository);
    this.logoutUseCase = new LogoutUseCase(this.authRepository);
    this.forgotPasswordUseCase = new ForgotPasswordUseCase(this.authRepository);
    this.resetPasswordUseCase = new ResetPasswordUseCase(this.authRepository);
  }
}

export const container = new Container();
