import { Router, type Request, type Response } from "express";

import asyncHandler from "@/utills/asyncHandler.js";

import type CompanyService from "./company.service.js";
import { companyRegisterDto } from "./dto/company-register.dto.js";

class CompanyController {
    public readonly router = Router()

    constructor(private readonly companyService: CompanyService) {
        this.initRoutes()
    }

    private initRoutes() {
        this.router.post('/', asyncHandler(this.register.bind(this)))
    }

    async register(req: Request, res: Response) {
        const registerData = companyRegisterDto(req.body)
        const company = this.companyService.register(registerData)
        res.status(201).json({
            success: true,
            data: {
                company
            }
        })
    }
}

export default CompanyController