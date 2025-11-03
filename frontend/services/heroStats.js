import { adrianApi } from '~/api/index.js'
export const heroStats = async () => {
  try {
    const response = await adrianApi.get('website-dashboard')
    return response
  } catch (error) {
    console.log(error)
  }
}
