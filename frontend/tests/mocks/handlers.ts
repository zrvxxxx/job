import { http, HttpResponse } from 'msw'

export const handlers = [
    http.post('/api/user', () => {
        return HttpResponse.json({ success: true, data: { token: '12345' }})
    })
]