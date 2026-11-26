import React from 'react'
import { useSelector } from 'react-redux'

function Temperature() {

  const temp = useSelector(state => state.temp.Tempvalue)

  return (
    <div className='border p-3'>
      <h1 className='text-center text-l'>Temperature of City Name :</h1>
      <h2 className='text-center'>
        {temp !== '' ? `${temp}°C` : '—'}
      </h2>
    </div>
  )
}

export default Temperature
