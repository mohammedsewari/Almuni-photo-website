import { Router } from 'express'

import {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
} from '../controllers/example-event-controller.js'

const router = Router()

router.get('/', listEvents)
router.get('/:id', getEvent)
router.post('/', createEvent)
router.put('/:id', updateEvent)

export default router