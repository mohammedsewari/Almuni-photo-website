/**
 * Example service.
 *
 * The service layer contains the application logic and is the only layer that
 * talks to the models. It is responsible for:
 *
 *  - everything the application does with data: querying, creating, updating,
 *    deleting, combining several models, running things in a transaction;
 *  - the rules that are true no matter who calls them, whether that is an HTTP
 *    request, a seeding script or a scheduled job;
 *  - detecting situations the caller cannot see in advance, such as an id that
 *    does not exist, and reporting them as an error.
 *
 * A service knows nothing about req, res, routes or middleware. That is what
 * makes it testable without starting a server, and reusable outside Express.
 *
 * Note the trade-off in the thrown objects below: { status, message } is an
 * HTTP concept leaking into a layer that should not care about HTTP. It keeps
 * the template small and matches the global error handler in index.js. In a
 * larger application you would throw your own error type (NotFoundError) and
 * map it onto a status code in that error handler.
 */
import { Example } from '../models/index.js'

export const getAllExamples = () => Example.findAll({ order: [['id', 'ASC']] })

export const getExampleById = async (id) => {
  const example = await Example.findByPk(id)

  if (!example) {
    throw { status: 404, message: `Example with id ${id} not found` }
  }

  return example
}
