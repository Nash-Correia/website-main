import { cmsApi } from '~/api/index.js'
export const subscribe = async ({ email, submittedPage }) => {
  const data = {
    email,
    submittedPage,
  }
  try {
    const response = await cmsApi.post('email-subscribers/subscribe/', data)
    return response
  } catch (error) {
    console.log(error)
  }
}
