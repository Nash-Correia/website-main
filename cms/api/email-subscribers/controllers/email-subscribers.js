'use strict'

/**
 * Read the documentation (https://strapi.io/documentation/v3.x/concepts/controllers.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  async create(ctx) {
    const message = `Subscribed successfully!`
    try {
      entity = await strapi.services['email-subscribers'].create(
        ctx.request.body
      )
    } catch (error) {}
    ctx.status = 200
    ctx.body = { message }
  },
}
