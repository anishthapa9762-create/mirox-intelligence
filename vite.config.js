import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import contactHandler from './api/contact.js'

function localContactApi() {
  return {
    name: 'mirox-local-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact', (request, response) => {
        response.status = status => {
          response.statusCode = status
          return response
        }
        response.json = body => {
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify(body))
        }

        if (request.method !== 'POST') {
          response.setHeader('Allow', 'POST')
          return response.status(405).json({ error: 'Method not allowed.' })
        }

        let body = ''
        let tooLarge = false
        request.setEncoding('utf8')
        request.on('data', chunk => {
          body += chunk
          if (body.length > 20000) tooLarge = true
        })
        request.on('end', async () => {
          if (tooLarge) return response.status(413).json({ error: 'The enquiry is too large.' })

          try {
            request.body = JSON.parse(body || '{}')
          } catch {
            return response.status(400).json({ error: 'The enquiry must be valid JSON.' })
          }

          try {
            await contactHandler(request, response)
          } catch (error) {
            console.error('Local contact endpoint failed.', error)
            if (!response.headersSent) {
              response.status(500).json({ error: 'The enquiry service encountered an error.' })
            }
          }
        })
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localContactApi()],
})
