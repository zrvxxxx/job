export const tokenStorage = {
    save(token: string) {
        try {
            localStorage.setItem('job_token', token)

            return true
        } catch {
            return false 
        }
    },

    get(token: string) {
        return localStorage.getItem(token)
    },

    has(token: string) {
        return localStorage.getItem(token) ? true : false
    }
}

export default tokenStorage