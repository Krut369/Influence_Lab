import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import nodemailer from 'nodemailer'
import path from 'path'

function parseJsonBody(req: any): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (chunk: any) => {
      body += chunk.toString()
    })
    req.on('end', () => {
      try {
        resolve(JSON.parse(body))
      } catch (e) {
        resolve({})
      }
    })
    req.on('error', (err: any) => {
      reject(err)
    })
  })
}

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  plugins: [
    react(),
    {
      name: 'email-api',
      configureServer(server) {
        server.middlewares.use(async (req, res, next) => {
          if (req.url === '/api/send-email' && req.method === 'POST') {
            try {
              const data = await parseJsonBody(req)
              const { name, number, email, categories, message } = data

              const transporter = nodemailer.createTransport({
                host: 'smtp.hostinger.com',
                port: 465,
                secure: true,
                auth: {
                  user: 'admin@semcomattendance.com',
                  pass: 'Semcom@2025',
                },
              })

              const mailOptions = {
                from: '"Influence Lab" <admin@semcomattendance.com>',
                to: 'saumilpatel789@gmail.com',
                subject: `New Consultation Booking from ${name}`,
                html: `
                  <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px; background-color: #f8fafc;">
                    <h2 style="color: #d97706; margin-bottom: 20px;">New Consultation Request</h2>
                    <table style="width: 100%; border-collapse: collapse;">
                      <tr>
                        <td style="padding: 8px 0; font-weight: bold; width: 150px;">Name:</td>
                        <td style="padding: 8px 0;">${name}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
                        <td style="padding: 8px 0;">${number}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-weight: bold;">Email:</td>
                        <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-weight: bold;">Services Needed:</td>
                        <td style="padding: 8px 0;">${categories && categories.length ? categories.join(', ') : 'None selected'}</td>
                      </tr>
                      <tr>
                        <td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Additional Details:</td>
                        <td style="padding: 8px 0; white-space: pre-wrap;">${message || 'No additional details provided.'}</td>
                      </tr>
                    </table>
                  </div>
                `,
              }

              await transporter.sendMail(mailOptions)

              res.writeHead(200, { 'Content-Type': 'application/json' })
              res.end(JSON.stringify({ success: true, message: 'Email sent successfully!' }))
            } catch (error: any) {
              console.error('Error sending email:', error)
              res.writeHead(500, { 'Content-Type': 'application/json' })
              res.end(JSON.stringify({ success: false, error: error.message }))
            }
          } else {
            next()
          }
        })
      },
    },
  ],
  server: {
    host: true,
    allowedHosts: true,
    watch: {
      ignored: ['**/*.mp4', '**/*.webm'],
    },
  },
})
