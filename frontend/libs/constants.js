const CMS_URL = process.env.STRAPI_CMS_URL || 'https://cms.iiasadvisory.com/'
const ADRIAN_URL = process.env.ADRIAN_URL
  ? `${process.env.ADRIAN_URL}`
  : 'https://www.iiasadrian.com/'

module.exports = {
  CMS_URL,
  ADRIAN_URL,
}
