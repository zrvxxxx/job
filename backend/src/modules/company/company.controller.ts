import { Router, type Request, type Response } from "express";

import asyncHandler from "@/utills/asyncHandler.js";

import type CompanyService from "./company.service.js";

class CompanyController {
    public readonly router = Router()

    constructor(private readonly companyService: CompanyService) {
        this.initRoutes()
    }

    private initRoutes() {
        this.router.post('/', asyncHandler(this.register.bind(this)))
    }

    async register(req: Request, res: Response) {

    }
}