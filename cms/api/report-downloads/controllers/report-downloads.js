'use strict'

/**
 * Read the documentation (https://strapi.io/documentation/v3.x/concepts/controllers.html#core-controllers)
 * to customize this controller
 */

module.exports = {
  async create(ctx) {
    const message = `Downloading file.`
    try {
      const entity = await strapi.services['report-downloads'].create(
        ctx.request.body
      )
    } catch (error) {
      console.log(error)
    }
    ctx.status = 200
    ctx.body = { message }
  },
}
