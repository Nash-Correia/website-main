import { adrianApi } from '~/api/index.js'

export const fetchEsgScores = async params => {
  try {
    const response = await adrianApi.get('esg-scores/', params)
    return response
  } catch (error) {
    console.log(error)
  }
}
