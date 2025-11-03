import { cmsApi } from '~/api/index.js'
export const submitInfo = async ({ email, name, mobile }) => {
  const data = {
    email,
    name,
    mobile,
  }
  try {
    const response = await cmsApi.post('report-downloads/submit', data)
    return response
  } catch (error) {
    console.log(error)
  }
}
