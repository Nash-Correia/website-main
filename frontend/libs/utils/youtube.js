const getVideoIdFromURL = url => {
  try {
    return url.split('?v=')[1]
  } catch (error) {
    console.error(error)
    return
  }
}

const getThumbnailFromURL = (url, quality = 'mq') => {
  try {
    return `https://img.youtube.com/vi/${getVideoIdFromURL(
      url
    )}/${quality}default.jpg`
  } catch (error) {
    console.error(error)
    return
  }
}

module.exports = {
  getVideoIdFromURL,
  getThumbnailFromURL,
}
