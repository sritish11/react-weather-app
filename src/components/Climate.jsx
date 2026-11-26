import React from 'react'
import { useSelector } from 'react-redux'

function Climate() {

  const climate = useSelector(state => state.climate.Climatevalue)

  return (
    <div className='border p-3'>
      <h1 className='text-center text-l'>Climate of City Name :</h1>
      <h2 className='text-center'>
        {climate !== '' ? climate : '—'}
      </h2>
    </div>
  )
}

export default Climate
