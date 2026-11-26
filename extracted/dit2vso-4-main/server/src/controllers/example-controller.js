/**
 * Example controller.
 *
 * The controller is the border between the HTTP world and the application.
 * It is the only layer that is allowed to touch req and res, and it is
 * responsible for:
 *
 *  - reading input from the request (req.params, req.query, req.body);
 *  - validating and converting that input before anything else happens.
 *    Everything arriving over HTTP is an untrusted string: an id from the URL
 *    is text until you turn it into a number, and a request body can contain
 *    any shape a client feels like sending. Reject bad input here with a 400,
 *    so the service can assume it receives clean data;
 *  - calling the right service function;
 *  - translating the result into an HTTP response: which status code, which
 *    fields go out, and which stay internal;
 *  - passing errors on. Because Express 5 forwards a rejected promise to the
 *    error handler automatically, no try/catch is needed here.
 *
 * The controller is NOT responsible for business rules or database access.
 * It should never import a model or contain a Sequelize query.
 */
import * as exampleService from '../services/example-service.js'

/**
 * Validates the :id URL parameter.
 * Later in the course this kind of check moves into reusable validation
 * middleware, so the controller only has to deal with valid input.
 */
const parseId = (value) => {
  const id = Number(value)

  if (!Number.isInteger(id) || id < 1) {
    throw { status: 400, message: `'${value}' is not a valid id` }
  }

  return id
}

export const getAllExamples = async (req, res) => {
  const examples = await exampleService.getAllExamples()
  res.json(examples)
}

export const getExampleById = async (req, res) => {
  const example = await exampleService.getExampleById(parseId(req.params.id))
  res.json(example)
}
