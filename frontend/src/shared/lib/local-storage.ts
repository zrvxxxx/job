export const tokenStorage = {
    saveToken(token: string) {
        try {
            localStorage.setItem('job_token', token)

            return true
        } catch {
            return false 
        }
    }
}

export default tokenStorage