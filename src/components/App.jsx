import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Home from './Home'
import { Provider } from 'react-redux'
import { weatherStore } from '../redux/weatherStore'

function App() {
  return (
    <>
    <Provider store={weatherStore}>
    <Header />
    <Home />
    <Footer />
    </Provider>
    </>
  )
}

export default App