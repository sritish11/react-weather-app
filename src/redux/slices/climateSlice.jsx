import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  Climatevalue: '',
}

const climateSlice = createSlice({
  name: 'climate',
  initialState,
  reducers: {
    setClimate: (state, action) => {
      state.Climatevalue = action.payload
    }
  }

});

export const {setClimate} = climateSlice.actions;
export default climateSlice.reducer
