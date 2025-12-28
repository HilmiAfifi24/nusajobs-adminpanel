import { Job, CreateJobDTO, UpdateJobDTO } from '../entities/Job';

export interface IJobRepository {
  getJobsByCompany(companyId: string, skip?: number, limit?: number): Promise<Job[]>;
  getJobById(jobId: string): Promise<Job>;
  createJob(job: CreateJobDTO): Promise<Job>;
  updateJob(jobId: string, job: UpdateJobDTO): Promise<Job>;
  deleteJob(jobId: string): Promise<void>;
  searchJobs(query: string, topK?: number): Promise<Job[]>;
}
