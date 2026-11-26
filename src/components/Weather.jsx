import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import useFetch from '../customHooks/useFetch'
import { setTemp } from '../redux/slices/tempSlice'
import { setWind } from '../redux/slices/windSlice'
import { setClimate } from '../redux/slices/climateSlice'

function Weather() {

  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getWeather = useFetch()
  const dispatch = useDispatch()

  async function handleSearch() {

    if (city.trim() === '') {
      setError('Please enter a city name.')
      return
    }

    setLoading(true)
    setError('')

    try {
      const data = await getWeather(city.trim())

      dispatch(setTemp(data.main.temp))
      dispatch(setWind(data.wind.speed))
      dispatch(setClimate(data.weather[0].main))
    } catch (err) {
      setError(err.message || 'Unable to fetch weather details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className='border p-3'>
      <h1 className='text-center text-l'>
        Enter your City Name
      </h1>

      <br />

      <input
        type="text"
        placeholder='Enter City Name'
        className="border flex mx-auto"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />

      <br />

      <p>
        <button
          className='border flex mx-auto pl-3 pr-3'
          onClick={handleSearch}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </p>

      {error && (
        <p role="alert" className="text-center mt-3 text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}

export default Weather
