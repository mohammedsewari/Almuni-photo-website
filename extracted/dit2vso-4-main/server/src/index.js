import express from 'express'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { swaggerSpec } from './swagger-config.js'
import exampleRouter from './routes/example-router.js'
import { initDatabase } from './models/index.js'
import eventRouter from './routes/example-event-router.js'

// Check if NODE_ENV environment variable is set, otherwise go to development mode
const nodeEnv = process.env.NODE_ENV || 'dev'
const port = process.env.PORT || 3000
const app = express()

// Set up basic JSON parsing and CORS headers.
// Leave this as it is. CORS_ORIGIN is set by the VPS (your team's www address). Locally it is not set,
// and the default below is the Vite dev server. Change it and the client can no longer reach the API.
const corsOrigins = (process.env.CORS_ORIGIN || 'http://localhost:5173,http://localhost:4173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)
app.use(express.json())
app.use(cors({ origin: corsOrigins }))

// Setup swagger and make it available on /api-docs.
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Setup database connection
await initDatabase()

// TODO: setup your routers here, remove the one (and the exampleRouter code) below
app.use('/examples', exampleRouter)
app.use('/events', eventRouter)

// Unknown route: the same JSON shape as every other error, so a client can always call response.json().
app.use((req, res) => {
  res.status(404).json({ message: `${req.method} ${req.originalUrl} not found` })
})

// Global error handler. In your code, throw an object with a status and message, and it will be caught here. We ignore one eslint call here, because next is needed.
app.use(function (err, req, res, _next) {
  // A failed model validation (too long, missing, not unique) is the client's fault: 400 with the fields.
  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.errors.map((e) => ({ field: e.path, message: e.message })),
    })
  }
  // Errors you threw yourself carry a status and a message meant for the client.
  // Anything else is a bug: it goes to the log (on the VPS: ~/backend.log), and in prod the client only hears that something went wrong.
  if (!err.status) {
    // eslint-disable-next-line no-console
    console.error(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`, err)
  }
  const expose = err.status || nodeEnv !== 'prod'
  res.status(err.status || 500).json({
    message: (expose && err.message) || 'Something went wrong!',
  })
})

// Setup server, by default on port 3000. Not during tests: Supertest gives the app its own server.
// Leave HOST as it is. The VPS sets it to 127.0.0.1 so that only the web server can reach the API. Locally it is not set.
if (nodeEnv !== 'test') {
  const host = process.env.HOST || undefined
  app.listen(port, host, () => {
    // We allow this one console log here, because it helps us understand the server is actually running.
    // eslint-disable-next-line no-console
    console.log(`App listening on ${host || 'all interfaces'}:${port}, running in ${nodeEnv} mode.`)
  })
}

// Export app for testing purposes
export default app
