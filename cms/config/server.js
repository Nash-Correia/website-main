require('dotenv').config({ path: require('find-config')('../../.env') })

module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('STRAPI_CMS_PORT', 1337),
  url: env('STRAPI_CMS_URL', 'https://cms.iiasadvisory.com'),
  admin: {
    auth: {
      secret: env('ADMIN_JWT_SECRET', 'd8ac896bbd47091d17e75e873a1eb65f'),
    },
  },
})
