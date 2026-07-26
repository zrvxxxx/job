import type ResponseRepository from "./response.repository.js";

class ResponseService {
  constructor(private readonly responseRepository: ResponseRepository) {}

  async create(userId: string, vacancyId: string) {
    return await this.responseRepository.create(userId, vacancyId)
  }
}

export default ResponseService