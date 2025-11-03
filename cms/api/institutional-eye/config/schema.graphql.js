const { sanitizeEntity } = require('strapi-utils')

module.exports = {
  query: `
    institutionalEyeBySlug(slug: String!): InstitutionalEye!
  `,
  resolver: {
    Query: {
      institutionalEyeBySlug: {
        description: 'Return the InstitutionalEye by the slug',
        resolverOf: 'application::institutional-eye.institutional-eye.findOne',
        async resolver(_, { slug }) {
          const entity = await strapi.services['institutional-eye'].findOne({
            slug,
            published: true,
          })
          if (entity) {
            return sanitizeEntity(entity, {
              model: strapi.models['institutional-eye'],
            })
          }
        },
      },
    },
  },
}
