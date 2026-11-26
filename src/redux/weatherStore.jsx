import { configureStore } from '@reduxjs/toolkit'
import tempReducer from './slices/tempSlice'
import windReducer from './slices/windSlice'
import climateReducer from './slices/climateSlice'

export const weatherStore = configureStore({
  reducer: {
    temp: tempReducer,
    wind: windReducer,
    climate : climateReducer
  }
})

