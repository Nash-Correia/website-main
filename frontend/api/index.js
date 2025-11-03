import { CMS_URL, ADRIAN_URL } from '~/libs/constants'
import { AXIOS_UTIL } from '~/libs/utils/axios'

const cmsApi = AXIOS_UTIL(CMS_URL)
const adrianApi = AXIOS_UTIL(`${ADRIAN_URL}api/`)

export { cmsApi, adrianApi }
