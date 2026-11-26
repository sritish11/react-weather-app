export default function useFetch() {

  async function getWeather(city) {

    const API_KEY = '46087a1fc49cd5d0ef445a5faf4193eb'
    const apiPath = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`

    const response = await fetch(apiPath)
    const data = await response.json()

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the spelling and try again.')
      }

      if (response.status === 401) {
        throw new Error('The weather API key is invalid or not activated.')
      }

      throw new Error(data.message || 'Unable to fetch weather details. Please try again.')
    }

    return data
  }

  return getWeather
}
