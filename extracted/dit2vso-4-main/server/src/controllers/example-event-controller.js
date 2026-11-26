import * as eventService from '../services/example-event-service.js'

export const listEvents = async (req, res, next) => {
  try {
    const events = await eventService.getAllEvents()
    res.json(events)
  } catch (err) {
    next(err)
  }example-event-service.js
}

export const getEvent = async (req, res, next) => {
  try {
    const event = await eventService.getEventById(req.params.id)
    res.json(event)
  } catch (err) {
    next(err)
  }
}

export const createEvent = async (req, res, next) => {
  try {
    const event = await eventService.createEvent(req.body)
    res.status(201).json(event)
  } catch (err) {
    next(err)
  }
}

export const updateEvent = async (req, res, next) => {
  try {
    const event = await eventService.updateEvent(req.params.id, req.body)
    res.json(event)
  } catch (err) {
    next(err)
  }
}