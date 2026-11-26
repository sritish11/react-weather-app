import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  Windvalue: '',
}

const windSlice = createSlice({
  name: 'wind',
  initialState,
  reducers: {
    setWind: (state, action) => {
      state.Windvalue = action.payload
    }
  }

});

export const {setWind} = windSlice.actions;
export default windSlice.reducer
