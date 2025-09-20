import { createSlice } from "@reduxjs/toolkit";

const BookingticketSlice = createSlice({
  name: "BookingticketSlice",
  initialState: [],
  reducers: {
    addtobook: (state,action) => {
        state.push(action.payload);
    },
  },
});
export const bookAction = BookingticketSlice.actions;
export default BookingticketSlice;
