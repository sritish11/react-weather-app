import React from 'react'
import Weather from './Weather'
import Temperature from './Temperature'
import WindSpeed from './WindSpeed'
import Climate from './Climate'

function Home() {
  return (
    <div>
      <h1 className='text-4xl font-bold text-center'>Welcome To Weather App</h1>
      <p className='text-center'>Enter Your City Name To Get Weather Details</p>
      <br/>
      <div className='grid grid-cols-2 justify-center gap-5 ml-10 mr-20 mb-20'>
        <div>
          <Weather/>
        </div>
        <div>
          <Temperature/>
        </div>
        <div>
          <WindSpeed/>
        </div>
        <div>
          <Climate/>
        </div>

      </div>
    </div>
  )
}

export default Home