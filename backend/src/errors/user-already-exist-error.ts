import AppError from "./app-error.js";

class UserAlreadyExistsError extends AppError {
    constructor(message: string) {
        super(409, message)
    }
}

export default UserAlreadyExistsError