import { Router } from 'express'

import type ResponseService from "./response.service.js";

class ResponseController {
  public readonly router = Router()
  
  constructor(private readonly responseService: ResponseService) {
    this.initRoutes()
  }

  private initRoutes() {
  }
}

export default ResponseController