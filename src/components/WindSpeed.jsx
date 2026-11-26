import React from 'react'
import { useSelector } from 'react-redux'

function WindSpeed() {

  const wind = useSelector(state => state.wind.Windvalue)

  return (
    <div className='border p-3'>
      <h1 className='text-center text-l'>Wind Speed of City Name :</h1>
      <h2 className='text-center'>
        {wind !== '' ? `${wind} m/s` : '—'}
      </h2>
    </div>
  )
}

export default WindSpeed
