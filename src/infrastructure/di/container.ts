import { AuthRepository } from '../repositories/AuthRepository';
import { RecruiterRepository } from '../repositories/RecruiterRepository';
import { CompanyManagementRepository } from '../repositories/CompanyManagementRepository';
import { JobManagementRepository } from '../repositories/JobManagementRepository';
import { LoginUseCase } from '@/src/core/application/use-cases/auth/LoginUseCase';
import { LogoutUseCase } from '@/src/core/application/use-cases/auth/LogoutUseCase';
import { ForgotPasswordUseCase } from '@/src/core/application/use-cases/auth/ForgotPasswordUseCase';
import { ResetPasswordUseCase } from '@/src/core/application/use-cases/auth/ResetPasswordUseCase';
import { GetRecruitersUseCase } from '@/src/core/application/use-cases/GetRecruitersUseCase';
import { CreateRecruiterUseCase } from '@/src/core/application/use-cases/CreateRecruiterUseCase';
import { GetCompaniesUseCase } from '@/src/core/application/use-cases/GetCompaniesUseCase';
import { GetCompaniesManagementUseCase } from '@/src/core/application/use-cases/GetCompaniesManagementUseCase';
import { GetJobsManagementUseCase } from '@/src/core/application/use-cases/GetJobsManagementUseCase';

class Container {
  // Repositories
  public authRepository: AuthRepository;
  public recruiterRepository: RecruiterRepository;
  public companyManagementRepository: CompanyManagementRepository;
  public jobManagementRepository: JobManagementRepository;

  // Use Cases
  public loginUseCase: LoginUseCase;
  public logoutUseCase: LogoutUseCase;
  public forgotPasswordUseCase: ForgotPasswordUseCase;
  public resetPasswordUseCase: ResetPasswordUseCase;
  public getRecruitersUseCase: GetRecruitersUseCase;
  public createRecruiterUseCase: CreateRecruiterUseCase;
  public getCompaniesUseCase: GetCompaniesUseCase;
  public getCompaniesManagementUseCase: GetCompaniesManagementUseCase;
  public getJobsManagementUseCase: GetJobsManagementUseCase;

  constructor() {
    // Initialize repositories
    this.authRepository = new AuthRepository();
    this.recruiterRepository = new RecruiterRepository();
    this.companyManagementRepository = new CompanyManagementRepository();
    this.jobManagementRepository = new JobManagementRepository();

    // Initialize use cases
    this.loginUseCase = new LoginUseCase(this.authRepository);
    this.logoutUseCase = new LogoutUseCase(this.authRepository);
    this.forgotPasswordUseCase = new ForgotPasswordUseCase(this.authRepository);
    this.resetPasswordUseCase = new ResetPasswordUseCase(this.authRepository);
    this.getRecruitersUseCase = new GetRecruitersUseCase(this.recruiterRepository);
    this.createRecruiterUseCase = new CreateRecruiterUseCase(this.recruiterRepository);
    this.getCompaniesUseCase = new GetCompaniesUseCase(this.recruiterRepository);
    this.getCompaniesManagementUseCase = new GetCompaniesManagementUseCase(this.companyManagementRepository);
    this.getJobsManagementUseCase = new GetJobsManagementUseCase(this.jobManagementRepository);
  }
}

export const container = new Container();
