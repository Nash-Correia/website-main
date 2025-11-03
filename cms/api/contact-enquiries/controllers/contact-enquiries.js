'use strict'

/**
 * Read the documentation (https://strapi.io/documentation/v3.x/concepts/controllers.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  async create(ctx) {
    const message = `Thanks for reaching out. We'll get in touch shortly.`
    try {
      entity = await strapi.services['contact-enquiries'].create(
        ctx.request.body
      )
    } catch (error) {}
    ctx.status = 200
    ctx.body = { message }
  },
}
