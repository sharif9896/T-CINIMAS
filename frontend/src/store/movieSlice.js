import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movies",
  initialState: [],
  reducers: {
    addmovies: (state, action) => {
      return action.payload;
    },
  },
});
export const movieAction = movieSlice.actions;
export default movieSlice;
