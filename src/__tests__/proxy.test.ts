// @vitest-environment node
import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'
import { proxy } from '@/proxy'

const request = (path: string, cookie = '') =>
    new NextRequest(`https://example.com${path}`, { headers: { cookie } })

const getRewrite = (response: Response) => response.headers.get('x-middleware-rewrite')

describe('proxy', () => {
    it('should serve the list homepage at / when the cookie says list', async () => {
        const response = await proxy(request('/', 'projects-view=list'))

        expect(getRewrite(response)).toBe('https://example.com/home-list')
        expect(response.headers.get('Content-Security-Policy')).toContain("default-src 'self'")
    })

    it.each(['', 'projects-view=grid', 'projects-view=nonsense'])(
        'should serve the default homepage with cookie "%s"',
        async (cookie) => {
            const response = await proxy(request('/', cookie))

            expect(getRewrite(response)).toBeNull()
            expect(response.headers.get('Content-Security-Policy')).toContain("default-src 'self'")
        }
    )

    it('should leave other pages alone', async () => {
        const response = await proxy(request('/writing', 'projects-view=list'))

        expect(getRewrite(response)).toBeNull()
    })

    it('should redirect the internal route to /', async () => {
        const response = await proxy(request('/home-list'))

        expect(response.headers.get('location')).toBe('https://example.com/')
    })
})
