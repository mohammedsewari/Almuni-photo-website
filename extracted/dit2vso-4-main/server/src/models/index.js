import { sequelize } from '../config/database.js'
import { Example } from './example.js'
import { User } from './user.js'
import { Event } from './event.js'



// Associations belong here, never inside the individual model files:
// two models importing each other would create a circular import.
// Category.hasMany(Example, { foreignKey: 'categoryId' });
// Example.belongsTo(Category, { foreignKey: 'categoryId' });

// the user who created the event
Event.belongsTo(User, {as: 'creator', foreignKey: 'createdBy'})
User.hasMany(Event, {as: 'createdEvents', foreignKey: 'createdBy'})

// the events a user attends (= the list of graduates of an event)
User.belongsToMany(Event, {through: 'event_attendees', as: 'attendingEvents', foreignKey: 'userId', otherKey: 'eventId'})
Event.belongsToMany(User, {through: 'event_attendees', as: 'attendees', foreignKey: 'eventId', otherKey: 'userId'})

//  What sync does depends on the environment:
//  - test: force, so the in-memory database starts with empty tables.
//  - dev:  alter, so a changed model definition is applied to the existing tables.
//          Convenient, but this is not a migration tool: it can lose data and keeps no history of schema changes.
//  - anything else: create the tables only if they do not exist yet.

export const initDatabase = async () => {
  await sequelize.authenticate()
  await sequelize.sync({
    force: process.env.NODE_ENV === 'test',
    alter: process.env.NODE_ENV === 'dev',
  })
}

export { sequelize, Example, User, Event }
