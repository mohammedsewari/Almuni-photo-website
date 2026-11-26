import { Event } from '../models/index.js'

export const getAllEvents = () => Event.findAll({ order: [['id', 'ASC']] })

export const getEventById = async (id) => {
  const event = await Event.findByPk(id)

  if (!event) {
    throw { status: 404, message: `Event with id ${id} not found` }
  }

  return event
}

export const createEvent = async ({ title, dateTime, graduatingClass }) => {
  return Event.create({
    title,
    dateTime: dateTime || null,
    graduatingClass: graduatingClass?.trim() || null,
  })
}

export const updateEvent = async (id, { title, dateTime, graduatingClass }) => {
  const event = await getEventById(id)

  if (title !== undefined) event.title = title
  if (dateTime !== undefined) event.dateTime = dateTime || null
  if (graduatingClass !== undefined) {
    event.graduatingClass = graduatingClass?.trim() || null
  }

  await event.save()
  return event
}