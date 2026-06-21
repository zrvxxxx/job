import { Router, type Request, type Response } from 'express';
import type AuthService from "./auth.service.js";
import asyncHandler from "@/utills/async-handler.js";

class AuthController {
    public readonly router = Router()

    constructor(private readonly authService: AuthService) {
        this.initRoutes()
    }

    private initRoutes() {
        this.router.post('/', asyncHandler(this.login.bind(this)))
    }

    async login(req: Request, res: Response) {
    }
}

export default AuthController