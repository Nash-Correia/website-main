import { adrianApi } from '~/api/index.js'
export const calendarMeetings = async () => {
  // const params = {
  //   year,
  //   month,
  // }
  try {
    const response = await adrianApi.get('calendar-meetings')
    return response
  } catch (error) {
    console.log(error)
  }
}
