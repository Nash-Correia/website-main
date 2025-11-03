import { cmsApi } from '~/api/index.js'

export const getInstitutionalEyes = async (query = '') => {
  const response = await cmsApi.get(
    `institutional-eyes${query ? '?' : ''}${query}`
  )
  return response
}

export const getInstitutionalEyesCount = async (query = '') => {
  const response = await cmsApi.get(
    `institutional-eyes/count${query ? '?' : ''}${query}`
  )
  return response
}
