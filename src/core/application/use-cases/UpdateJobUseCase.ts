import { IJobRepository } from '../../domain/repositories/IJobRepository';
import { UpdateJobDTO } from '../../domain/entities/Job';

export class UpdateJobUseCase {
  constructor(private jobRepository: IJobRepository) {}

  async execute(jobId: string, data: UpdateJobDTO): Promise<void> {
    if (!jobId || jobId.trim() === '') {
      throw new Error('Job ID is required');
    }

    if (data.title !== undefined && data.title.trim() === '') {
      throw new Error('Job title cannot be empty');
    }

    if (data.description !== undefined && data.description.trim() === '') {
      throw new Error('Job description cannot be empty');
    }

    if (data.top_k !== undefined && (data.top_k < 1 || data.top_k > 100)) {
      throw new Error('Top K must be between 1 and 100');
    }

    if (data.status !== undefined && !['open', 'closed'].includes(data.status)) {
      throw new Error('Status must be either "open" or "closed"');
    }

    await this.jobRepository.updateJob(jobId, data);
  }
}
