import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  Tempvalue: '',
}

const tempSlice = createSlice({
  name: 'temp',
  initialState,
  reducers: {
    setTemp: (state, action) => {
      state.Tempvalue = action.payload
    }
  }

});

export const {setTemp} = tempSlice.actions;
export default tempSlice.reducer
