import ConflictError from "@/errors/ConflictError.js";

import type ResponseRepository from "./response.repository.js";

class ResponseService {
  constructor(private readonly responseRepository: ResponseRepository) {}

  async create(userId: string, vacancyId: string) {
    const isResponseExists =
      await this.responseRepository.existsByUserIdAndVacancyId(userId, vacancyId)
    if (isResponseExists) {
      throw new ConflictError('такой отклик уже существует')
    }
    
    return await this.responseRepository.create(userId, vacancyId)
  }
}

export default ResponseService