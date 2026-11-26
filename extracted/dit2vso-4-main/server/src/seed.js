/**
 * Database seed script.
 *
 * A second entry point into the application, next to index.js. Where index.js
 * starts an HTTP server, this file fills the database with data to develop
 * against, then exits. Both sit on top of the same models, which is exactly the
 * point of keeping the models free of any knowledge about Express.
 *
 * Run it with: npm run seed
 *
 * Seeding is destructive on purpose: it drops every table and recreates it, so
 * you always start from the same known state. That is what makes a bug
 * reproducible ("run npm run seed, then open /examples/2").
 *
 * There is no seed command on the VPS: seed on your laptop and copy
 * db/database.dev.sqlite to the server as repo/server/db/database.prod.sqlite
 * (see the README in the root of the repository, step 5).
 */
import { sequelize, Example, User, Event } from './models/index.js'

// Guard: dropping the tables of a production database is never what you want.
// On the VPS you never seed; you copy a seeded development database (see the README).
if (process.env.NODE_ENV === 'prod') {
  throw new Error('Refusing to seed the production database')
}

// Drops and recreates the tables (force: true)
await sequelize.sync({ force: true })

// Create records for the models that we have
await Example.bulkCreate([
  { value: 'Hello World' },
  { value: 'Second example' },
  { value: 'Third example' },
])

const count = await Example.count()

// eslint-disable-next-line no-console
console.log(`Seeded ${count} examples into the ${process.env.NODE_ENV} database.`)

// Close the database connection
await sequelize.close()
