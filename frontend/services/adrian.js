import { adrianApi } from '~/api/index.js'
// export const companiesCovered = async page => {
//   const params = {
//     page,
//   }
//   try {
//     const response = await adrianApi.get('companies-covered', params)
//     return response
//   } catch (error) {
//     console.log(error)
//   }
// }

export const votingRecommendations = async params => {
  try {
    const response = await adrianApi.get(
      'website-voting-recommendation',
      params
    )
    return response
  } catch (error) {
    console.log(error)
  }
}
