import axios from 'axios'

export const AXIOS_UTIL = apiUrl => {
  const apiAxios = axios.create({
    baseURL: apiUrl,
  })

  const api = {
    get(endpoint, params = {}) {
      return apiAxios.get(endpoint, {
        params,
      })
    },
    post(endpoint, data) {
      return apiAxios.post(endpoint, data)
    },
  }

  return api
}
