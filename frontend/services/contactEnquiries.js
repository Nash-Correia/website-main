import { cmsApi } from '~/api/index.js'
export const contact = async ({ email, name, message }) => {
  const data = {
    email,
    name,
    message,
  }
  try {
    const response = await cmsApi.post('contact-enquiries/submit', data)
    return response
  } catch (error) {
    console.log(error)
  }
}
