import type { LoginUserData } from "../model/types"

const loginAPI = {
    async login(loginData: LoginUserData) {
        const response = await fetch('/api/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(loginData)
        })
        return await response.json()
    }
}

export default loginAPI