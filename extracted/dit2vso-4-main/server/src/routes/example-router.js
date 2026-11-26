/**
 * Example router.
 *
 * A router is a routing table and nothing more: it maps a URL and an HTTP method
 * onto a controller function, and decides which middleware runs before that
 * controller (authentication, validation, file uploads, and so on).
 *
 * This router is mounted on /examples in index.js, so the paths below are
 * relative to that prefix: '/' is GET /examples and '/:id' is GET /examples/1.
 *
 * Rule of thumb: if you find yourself reading req.body or calling a model here,
 * the code belongs in the controller or the service instead.
 */
import express from 'express'
import * as exampleController from '../controllers/example-controller.js'

const router = express.Router()

router.get('/', exampleController.getAllExamples)
router.get('/:id', exampleController.getExampleById)

export default router
