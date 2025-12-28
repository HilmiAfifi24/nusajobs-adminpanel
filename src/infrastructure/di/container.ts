import { AuthRepository } from '../repositories/AuthRepository';
import { RecruiterRepository } from '../repositories/RecruiterRepository';
import { CompanyManagementRepository } from '../repositories/CompanyManagementRepository';
import { CompanyRepository } from '../repositories/CompanyRepository';
import { JobManagementRepository } from '../repositories/JobManagementRepository';
import { JobRepository } from '../repositories/JobRepository';
import { LoginUseCase } from '@/src/core/application/use-cases/auth/LoginUseCase';
import { LogoutUseCase } from '@/src/core/application/use-cases/auth/LogoutUseCase';
import { ForgotPasswordUseCase } from '@/src/core/application/use-cases/auth/ForgotPasswordUseCase';
import { ResetPasswordUseCase } from '@/src/core/application/use-cases/auth/ResetPasswordUseCase';
import { GetRecruitersUseCase } from '@/src/core/application/use-cases/GetRecruitersUseCase';
import { CreateRecruiterUseCase } from '@/src/core/application/use-cases/CreateRecruiterUseCase';
import { GetCompaniesUseCase } from '@/src/core/application/use-cases/GetCompaniesUseCase';
import { GetCompaniesManagementUseCase } from '@/src/core/application/use-cases/GetCompaniesManagementUseCase';
import { GetJobsManagementUseCase } from '@/src/core/application/use-cases/GetJobsManagementUseCase';
import { GetJobsUseCase } from '@/src/core/application/use-cases/GetJobsUseCase';
import { CreateJobUseCase } from '@/src/core/application/use-cases/CreateJobUseCase';
import { DeleteJobUseCase } from '@/src/core/application/use-cases/DeleteJobUseCase';
import { GetJobByIdUseCase } from '@/src/core/application/use-cases/GetJobByIdUseCase';
import { UpdateJobUseCase } from '@/src/core/application/use-cases/UpdateJobUseCase';
import { GetMyCompanyUseCase } from '@/src/core/application/use-cases/GetMyCompanyUseCase';
import { CreateCompanyUseCase } from '@/src/core/application/use-cases/CreateCompanyUseCase';
import { UpdateCompanyUseCase } from '@/src/core/application/use-cases/UpdateCompanyUseCase';

class Container {
  // Repositories
  public authRepository: AuthRepository;
  public recruiterRepository: RecruiterRepository;
  public companyManagementRepository: CompanyManagementRepository;
  public companyRepository: CompanyRepository;
  public jobManagementRepository: JobManagementRepository;
  public jobRepository: JobRepository;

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
  public getJobsUseCase: GetJobsUseCase;
  public createJobUseCase: CreateJobUseCase;
  public deleteJobUseCase: DeleteJobUseCase;
  public getJobByIdUseCase: GetJobByIdUseCase;
  public updateJobUseCase: UpdateJobUseCase;
  public getMyCompanyUseCase: GetMyCompanyUseCase;
  public createCompanyUseCase: CreateCompanyUseCase;
  public updateCompanyUseCase: UpdateCompanyUseCase;

  constructor() {
    // Initialize repositories
    this.authRepository = new AuthRepository();
    this.recruiterRepository = new RecruiterRepository();
    this.companyManagementRepository = new CompanyManagementRepository();
    this.companyRepository = new CompanyRepository();
    this.jobManagementRepository = new JobManagementRepository();
    this.jobRepository = new JobRepository();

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
    this.getJobsUseCase = new GetJobsUseCase(this.jobRepository);
    this.createJobUseCase = new CreateJobUseCase(this.jobRepository);
    this.deleteJobUseCase = new DeleteJobUseCase(this.jobRepository);
    this.getJobByIdUseCase = new GetJobByIdUseCase(this.jobRepository);
    this.updateJobUseCase = new UpdateJobUseCase(this.jobRepository);
    this.getMyCompanyUseCase = new GetMyCompanyUseCase(this.companyRepository);
    this.createCompanyUseCase = new CreateCompanyUseCase(this.companyRepository);
    this.updateCompanyUseCase = new UpdateCompanyUseCase(this.companyRepository);
  }
}

export const container = new Container();
