import type ResponseRepository from "./response.repository.js";

class ResponseService {
  constructor(private readonly responseRepository: ResponseRepository) {}
}

export default ResponseService