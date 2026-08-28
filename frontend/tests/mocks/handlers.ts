import { http, HttpResponse } from 'msw'

export const handlers = [
    http.post('/api/users', () => {
        return HttpResponse.json({ success: true, data: { token: '12345' }})
    })
];